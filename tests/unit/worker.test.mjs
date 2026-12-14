import test from "node:test";
import assert from "node:assert/strict";
import worker from "../../workers/api/src/index.mjs";

test("health endpoint returns service status", async () => {
  const response = await worker.fetch(new Request("https://api.example.test/health"), {});
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok", service: "futron-api", version: "0.1.0" });
});

test("unknown routes return 404", async () => {
  const response = await worker.fetch(new Request("https://api.example.test/missing"), {});
  assert.equal(response.status, 404);
});

test("allowed origins receive CORS headers", async () => {
  const request = new Request("https://api.example.test/health", {
    headers: { Origin: "https://futron.example" },
  });
  const response = await worker.fetch(request, { ALLOWED_ORIGINS: "https://futron.example" });
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), "https://futron.example");
});

test("unlisted origins are rejected", async () => {
  const request = new Request("https://api.example.test/health", {
    headers: { Origin: "https://untrusted.example" },
  });
  const response = await worker.fetch(request, { ALLOWED_ORIGINS: "https://futron.example" });
  assert.equal(response.status, 403);
});

test("preflight requests return allowed methods and headers", async () => {
  const request = new Request("https://api.example.test/health", {
    method: "OPTIONS",
    headers: { Origin: "http://localhost:5173" },
  });
  const response = await worker.fetch(request, {});
  assert.equal(response.status, 204);
  assert.match(response.headers.get("Access-Control-Allow-Methods") ?? "", /GET/);
});
