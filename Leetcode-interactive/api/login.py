import json
import os
from http.server import BaseHTTPRequestHandler


class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        configured_password = os.environ.get("ACCESS_PASSWORD")
        access_token = os.environ.get("ACCESS_TOKEN")
        if not configured_password or not access_token:
            self._send_json({"ok": False, "error": "Auth is not configured."}, 500)
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            payload = json.loads(self.rfile.read(length))
        except Exception:
            self._send_json({"ok": False, "error": "Invalid login request."}, 400)
            return

        if payload.get("password") != configured_password:
            self._send_json({"ok": False, "error": "Incorrect password."}, 401)
            return

        cookie = (
            f"leetcode_interactive_auth={access_token}; "
            "Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000"
        )
        self._send_json({"ok": True}, headers={"Set-Cookie": cookie})

    def _send_json(self, payload, status=200, headers=None):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        for key, value in (headers or {}).items():
            self.send_header(key, value)
        self.end_headers()
        self.wfile.write(body)
