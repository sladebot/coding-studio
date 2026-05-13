const COOKIE_NAME = "leetcode_interactive_auth";

function readCookie(cookieHeader: string | null, name: string) {
  if (!cookieHeader) return "";
  const cookies = cookieHeader.split(";").map((cookie) => cookie.trim());
  const match = cookies.find((cookie) => cookie.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : "";
}

function jsonResponse(payload: unknown, status: number) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json"
    }
  });
}

export default function middleware(request: Request) {
  const url = new URL(request.url);
  const accessToken = process.env.ACCESS_TOKEN;

  if (!accessToken) {
    if (url.pathname.startsWith("/api/")) {
      return jsonResponse({ ok: false, error: "Auth is not configured." }, 500);
    }
    return new Response("Auth is not configured. Set ACCESS_PASSWORD and ACCESS_TOKEN in Vercel.", {
      status: 500,
      headers: {
        "content-type": "text/plain"
      }
    });
  }

  const cookieToken = readCookie(request.headers.get("cookie"), COOKIE_NAME);
  if (cookieToken === accessToken) return;

  if (url.pathname.startsWith("/api/")) {
    return jsonResponse({ ok: false, error: "Unauthorized." }, 401);
  }

  url.pathname = "/login.html";
  url.search = "";
  return Response.redirect(url);
}

export const config = {
  matcher: [
    "/",
    "/index.html",
    "/app.js",
    "/styles.css",
    "/run-python",
    "/api/run-python",
    "/api/logout"
  ]
};
