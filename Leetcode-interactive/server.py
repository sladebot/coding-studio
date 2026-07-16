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

    def normalize(value, unordered=False):
        if not unordered:
            return value

        def canonical(item):
            if isinstance(item, list):
                return sorted(canonical(child) for child in item)
            return json.dumps(item, sort_keys=True)

        return canonical(value)

    def matches(actual, expected, unordered=False):
        if expected == "__ANY__":
            return True
        if unordered:
            return normalize(actual, True) == normalize(expected, True)
        if isinstance(actual, list) and isinstance(expected, list):
            return len(actual) == len(expected) and all(matches(left, right) for left, right in zip(actual, expected))
        return actual == expected

    def expected_passed(actual, test):
        if "expectedOneOf" in test:
            return actual in test["expectedOneOf"]
        return matches(actual, test["expected"], test.get("unordered", False))

    if payload.get("className"):
        target_class = namespace.get(payload["className"])
        if target_class is None:
            raise NameError(f"Could not find class {payload['className']}. Keep the LeetCode-style class name unchanged.")

        results = []
        for index, test in enumerate(payload["tests"], start=1):
            try:
                instance = None
                actual = []
                for operation, args in zip(test["operations"], test["args"]):
                    resolved_args = [actual[-1] if arg == "__PREV__" else arg for arg in args]
                    if operation == payload["className"]:
                        instance = target_class(*resolved_args)
                        actual.append(None)
                    else:
                        actual.append(getattr(instance, operation)(*resolved_args))
                passed = expected_passed(actual, test)
                results.append({
                    "index": index,
                    "pass": passed,
                    "actual": actual,
                    "expected": test["expected"],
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
        sys.exit(0)

    solution_class = namespace.get("Solution")
    if solution_class is not None:
        target = getattr(solution_class(), payload["fn"], None)
    else:
        target = namespace.get(payload["fn"])

    if not callable(target):
        raise NameError(f"Could not find Solution.{payload['fn']}(...). Keep the LeetCode-style method name unchanged.")

    results = []
    for index, test in enumerate(payload["tests"], start=1):
        try:
            args = test["args"]
            actual = target(*args)
            if "mutatesArg" in test:
                actual = args[test["mutatesArg"]]
            expected = test["expected"]
            passed = expected_passed(actual, test)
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
