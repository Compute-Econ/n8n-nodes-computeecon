import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

import { createApiHandler } from "../../compute-econ/worker/src/handler.ts";

const require = createRequire(import.meta.url);
const { ComputeEcon } = require("../dist/nodes/ComputeEcon/ComputeEcon.node.js");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../../compute-econ/data");
const catalog = {
  models: JSON.parse(fs.readFileSync(path.join(dataDir, "models.json"), "utf8")),
  gpus: JSON.parse(fs.readFileSync(path.join(dataDir, "gpus.json"), "utf8")),
  apis: JSON.parse(fs.readFileSync(path.join(dataDir, "apis.json"), "utf8")),
};

const apiHandler = createApiHandler(catalog);
const envCfg = {
  ALLOWED_ORIGINS: "https://computeecon.com",
  RATE_LIMIT_PER_MIN: "50",
  ALLOW_PUBLIC_DEMO: "false",
  API_KEYS_CSV: "sk_test_n8n",
};

const server = http.createServer(async (req, res) => {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const body = chunks.length ? Buffer.concat(chunks) : undefined;
  const webReq = new Request(`http://127.0.0.1${req.url}`, {
    method: req.method,
    headers: req.headers,
    body: req.method === "GET" ? undefined : body,
  });
  const webRes = await apiHandler(webReq, envCfg);
  res.writeHead(webRes.status, Object.fromEntries(webRes.headers.entries()));
  res.end(await webRes.text());
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();

try {
  const node = new ComputeEcon();
  const params = {
    operation: "optimizeDeployment",
    modelId: "qwen3-235b-a22b",
    quantization: "fp8",
    promptTokens: 2000,
    outputTokens: 500,
    dailyRequests: 30000,
    peakConcurrency: 8,
    mlopsOverhead: 1000,
  };
  const ctx = {
    getInputData: () => [{ json: {} }],
    getCredentials: async () => ({
      rapidApiKey: "sk_test_n8n",
      rapidApiHost: "computeecon-ai-gpu-llm-economics.p.rapidapi.com",
      customBaseUrl: `http://127.0.0.1:${port}`,
    }),
    getNodeParameter: (name) => params[name],
  };

  const [out] = await node.execute.call(ctx);
  assert.equal(out.length, 1);
  assert.equal(out[0].json.model_id, "qwen3-235b-a22b");
  assert.ok(out[0].json.vram_tp1.total_vram_gb > 200);
  // Also validate both JSON workflow templates parse cleanly
  JSON.parse(fs.readFileSync(path.resolve(__dirname, "../templates/ai-agency-auto-quoter.json"), "utf8"));
  JSON.parse(fs.readFileSync(path.resolve(__dirname, "../templates/weekly-gpu-price-drop-slack-alert.json"), "utf8"));
  console.log("N8N COMMUNITY NODE & TEMPLATES E2E TEST PASSED!");
} finally {
  server.close();
}
