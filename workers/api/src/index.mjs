const DEFAULT_ORIGINS = ["http://localhost:5173"];

function allowedOrigins(env) {
  return (env.ALLOWED_ORIGINS ?? DEFAULT_ORIGINS.join(","))
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function json(data, status, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });
}

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

export default {
  async fetch(request, env = {}) {
    const origin = request.headers.get("Origin");
    const origins = allowedOrigins(env);

    if (origin && !origins.includes(origin)) {
      return json({ error: "Origin is not allowed." }, 403);
    }

    const headers = origin ? corsHeaders(origin) : {};
    if (request.method === "OPTIONS") {
      return new Response(null, { status: origin ? 204 : 400, headers });
    }

    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return json({ status: "ok", service: "futron-api", version: "0.1.0" }, 200, headers);
    }

    return json({ error: "Route not found." }, 404, headers);
  },
};
