const http = require("http");
const https = require("https");
const crypto = require("crypto");
const { URL } = require("url");

const PORT = process.env.PORT || 4000;
const CLIENT_ID = process.env.GITHUB_CLIENT_ID;
const CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET;
const SITE_URL = process.env.SITE_URL || "https://yinxinggu.com";
const PROXY_URL = process.env.PROXY_URL || "https://auth.yinxinggu.com";
const REPO = process.env.GITHUB_REPO || "yinxinggu/yinxinggu-blog";
const ORIGIN = new URL(SITE_URL).origin;

if (!CLIENT_ID || !CLIENT_SECRET) {
  console.error("Missing GITHUB_CLIENT_ID or GITHUB_CLIENT_SECRET");
  process.exit(1);
}

function sendJson(res, status, data, headers = {}) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": ORIGIN,
    "Access-Control-Allow-Credentials": "true",
    ...headers,
  });
  res.end(JSON.stringify(data));
}

function sendText(res, status, text, headers = {}) {
  res.writeHead(status, {
    "Content-Type": "text/plain; charset=utf-8",
    ...headers,
  });
  res.end(text);
}

function exchangeCodeForToken(code) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      code,
    });

    const req = https.request(
      {
        hostname: "github.com",
        path: "/login/oauth/access_token",
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(payload),
          "User-Agent": "yinxinggu-oauth-proxy",
        },
      },
      (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          try {
            resolve(JSON.parse(body));
          } catch (error) {
            reject(error);
          }
        });
      },
    );

    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

const server = http.createServer(async (req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": ORIGIN,
      "Access-Control-Allow-Credentials": "true",
      "Access-Control-Allow-Methods": "GET,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    return res.end();
  }

  if (requestUrl.pathname === "/") {
    return sendText(res, 200, "Hello 👋");
  }

  if (requestUrl.pathname === "/auth") {
    const state = crypto.randomBytes(24).toString("hex");
    const redirect = new URL("https://github.com/login/oauth/authorize");
    redirect.searchParams.set("client_id", CLIENT_ID);
    redirect.searchParams.set("scope", "repo");
    redirect.searchParams.set("redirect_uri", `${PROXY_URL}/callback`);
    redirect.searchParams.set("state", state);
    redirect.searchParams.set("repo", REPO);

    res.writeHead(302, {
      Location: redirect.toString(),
      "Set-Cookie": `oauth_state=${state}; HttpOnly; Path=/; SameSite=Lax; Secure`,
    });
    return res.end();
  }

  if (requestUrl.pathname === "/callback") {
    const code = requestUrl.searchParams.get("code");
    const state = requestUrl.searchParams.get("state");
    const cookie = req.headers.cookie || "";
    const match = cookie.match(/oauth_state=([^;]+)/);
    const storedState = match ? match[1] : null;

    if (!code || !state || !storedState || state !== storedState) {
      return sendText(res, 400, "Invalid OAuth state");
    }

    try {
      const tokenResponse = await exchangeCodeForToken(code);
      if (!tokenResponse.access_token) {
        return sendText(res, 500, "Failed to obtain access token");
      }

      const message = {
        token: tokenResponse.access_token,
        provider: "github",
      };

      const html = `<!doctype html>
<html>
  <body>
    <script>
      (function () {
        const receiveOrigin = ${JSON.stringify(ORIGIN)};
        const message = ${JSON.stringify(message)};
        if (window.opener) {
          window.opener.postMessage('authorization:github:success:' + JSON.stringify(message), receiveOrigin);
        }
        window.close();
      })();
    </script>
    Login complete. You can close this window.
  </body>
</html>`;

      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Set-Cookie": "oauth_state=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax; Secure",
      });
      return res.end(html);
    } catch (error) {
      console.error(error);
      return sendText(res, 500, "OAuth exchange failed");
    }
  }

  return sendText(res, 404, "Not found");
});

server.listen(PORT, () => {
  console.log(`OAuth proxy listening on ${PORT}`);
});
