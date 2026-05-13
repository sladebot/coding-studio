#!/usr/bin/env python3
import json
import os
import subprocess
import sys
import tempfile
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


RUNNER = r"""
import json
import sys
import traceback

payload = json.loads(sys.stdin.read())
namespace = {}

try:
    exec(payload["code"], namespace)
    solution_class = namespace.get("Solution")
    if solution_class is not None:
        target = getattr(solution_class(), payload["fn"], None)
    else:
        target = namespace.get(payload["fn"])

    if not callable(target):
        raise NameError(f"Could not find Solution.{payload['fn']}(...). Keep the LeetCode-style method name unchanged.")

    def normalize(value, unordered=False):
        if not unordered:
            return value
        return sorted(json.dumps(item, sort_keys=True) for item in value)

    results = []
    for index, test in enumerate(payload["tests"], start=1):
        try:
            actual = target(*test["args"])
            expected = test["expected"]
            passed = normalize(actual, test.get("unordered", False)) == normalize(expected, test.get("unordered", False))
            results.append({
                "index": index,
                "pass": passed,
                "actual": actual,
                "expected": expected,
            })
        except Exception:
            results.append({
                "index": index,
                "pass": False,
                "actual": None,
                "expected": test.get("expected"),
                "error": traceback.format_exc(limit=4),
            })

    print(json.dumps({"ok": True, "results": results}))
except Exception:
    print(json.dumps({"ok": False, "error": traceback.format_exc(limit=6)}))
"""


class PracticeHandler(SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path != "/run-python":
            self.send_error(404)
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            payload = json.loads(self.rfile.read(length))
        except Exception as exc:
            self._send_json({"ok": False, "error": f"Invalid request: {exc}"}, 400)
            return

        with tempfile.NamedTemporaryFile("w", suffix=".py", delete=False) as handle:
            handle.write(RUNNER)
            runner_path = handle.name

        try:
            completed = subprocess.run(
                [sys.executable, runner_path],
                input=json.dumps(payload),
                text=True,
                capture_output=True,
                timeout=3,
            )
        except subprocess.TimeoutExpired:
            self._send_json({"ok": False, "error": "Execution timed out after 3 seconds."})
            return
        finally:
            try:
                os.unlink(runner_path)
            except OSError:
                pass

        if completed.returncode != 0:
            self._send_json({"ok": False, "error": completed.stderr or "Python runner failed."})
            return

        try:
            self._send_json(json.loads(completed.stdout))
        except json.JSONDecodeError:
            self._send_json({"ok": False, "error": completed.stdout or "Runner returned invalid output."})

    def _send_json(self, payload, status=200):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8080"))
    server = ThreadingHTTPServer(("127.0.0.1", port), PracticeHandler)
    print(f"Serving Coding Practice Studio on http://localhost:{port}")
    server.serve_forever()
