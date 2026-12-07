"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComputeEcon = void 0;

const RAPIDAPI_DEFAULT_HOST = "computeecon-ai-gpu-llm-economics.p.rapidapi.com";
const RAPIDAPI_SIGNUP = "https://rapidapi.com/TLILIMansour/api/computeecon-ai-gpu-llm-economics";

class ComputeEcon {
  constructor() {
    this.description = {
      displayName: "ComputeEcon",
      name: "computeEcon",
      icon: "file:computeecon.svg",
      group: ["transform"],
      version: 1,
      subtitle: '={{$parameter["operation"]}}',
      description:
        "Deterministic AI GPU VRAM physics, roofline latency, and Self-Host vs. Serverless LLM API break-even optimizer",
      defaults: { name: "ComputeEcon" },
      inputs: ["main"],
      outputs: ["main"],
      credentials: [{ name: "computeEconApi", required: true }],
      properties: [
        {
          displayName: "Operation",
          name: "operation",
          type: "options",
          noDataExpression: true,
          options: [
            {
              name: "Optimize Deployment & Break-Even",
              value: "optimizeDeployment",
              action: "Rank cloud GPUs vs serverless APIs and solve break-even",
            },
            {
              name: "Analyze Break-Even Only",
              value: "analyzeBreakeven",
              action: "Solve exact self-host vs API crossover volume",
            },
            {
              name: "Calculate VRAM",
              value: "calculateVram",
              action: "Calculate exact Dense/MoE GQA/MLA VRAM breakdown",
            },
            {
              name: "List Supported Models",
              value: "listModels",
              action: "List all supported LLM architectures",
            },
          ],
          default: "optimizeDeployment",
        },
        {
          displayName: "Model ID",
          name: "modelId",
          type: "string",
          default: "llama-3.3-70b",
          required: true,
          displayOptions: {
            show: { operation: ["optimizeDeployment", "analyzeBreakeven", "calculateVram"] },
          },
          description:
            "e.g. llama-4-scout, llama-3.3-70b, deepseek-v3, qwen3-235b-a22b, gpt-oss-120b, mistral-large-2",
        },
        {
          displayName: "Quantization",
          name: "quantization",
          type: "options",
          options: [
            { name: "FP8", value: "fp8" },
            { name: "FP16", value: "fp16" },
            { name: "BF16", value: "bf16" },
            { name: "INT8", value: "int8" },
            { name: "Q6_K", value: "q6_k" },
            { name: "Q4_K_M", value: "q4_k_m" },
            { name: "INT4 AWQ", value: "int4_awq" },
          ],
          default: "fp8",
          displayOptions: {
            show: { operation: ["optimizeDeployment", "analyzeBreakeven", "calculateVram"] },
          },
        },
        {
          displayName: "Prompt Tokens",
          name: "promptTokens",
          type: "number",
          default: 2000,
          displayOptions: { show: { operation: ["optimizeDeployment", "analyzeBreakeven"] } },
        },
        {
          displayName: "Output Tokens",
          name: "outputTokens",
          type: "number",
          default: 500,
          displayOptions: { show: { operation: ["optimizeDeployment", "analyzeBreakeven"] } },
        },
        {
          displayName: "Daily Requests",
          name: "dailyRequests",
          type: "number",
          default: 25000,
          displayOptions: { show: { operation: ["optimizeDeployment", "analyzeBreakeven"] } },
        },
        {
          displayName: "Peak Concurrency",
          name: "peakConcurrency",
          type: "number",
          default: 8,
          displayOptions: { show: { operation: ["optimizeDeployment", "analyzeBreakeven"] } },
        },
        {
          displayName: "Monthly MLOps Overhead (USD)",
          name: "mlopsOverhead",
          type: "number",
          default: 0,
          description: "Optional monthly SRE/DevOps labor added to self-hosted GPU TCO",
          displayOptions: { show: { operation: ["optimizeDeployment", "analyzeBreakeven"] } },
        },
        {
          displayName: "Sequence Length",
          name: "seqLen",
          type: "number",
          default: 8192,
          displayOptions: { show: { operation: ["calculateVram"] } },
        },
        {
          displayName: "Concurrency",
          name: "concurrency",
          type: "number",
          default: 8,
          displayOptions: { show: { operation: ["calculateVram"] } },
        },
        {
          displayName: "Tensor Parallel Size (TP)",
          name: "tpSize",
          type: "number",
          default: 1,
          displayOptions: { show: { operation: ["calculateVram"] } },
        },
      ],
    };
  }

  async execute() {
    const items = this.getInputData();
    const creds = await this.getCredentials("computeEconApi");
    const rapidKey = String(creds.rapidApiKey || "").trim();
    const rapidHost = String(creds.rapidApiHost || RAPIDAPI_DEFAULT_HOST).trim();
    const customBase = String(creds.customBaseUrl || "").trim().replace(/\/+$/, "");

    if (!rapidKey && !customBase) {
      throw new Error(
        `Missing RapidAPI Key. Subscribe free (100 calls/mo) at ${RAPIDAPI_SIGNUP}`
      );
    }

    const baseUrl = customBase || `https://${rapidHost}`;
    const headers = { "Content-Type": "application/json" };
    if (customBase) {
      if (rapidKey) headers["Authorization"] = `Bearer ${rapidKey}`;
    } else {
      headers["X-RapidAPI-Key"] = rapidKey;
      headers["X-RapidAPI-Host"] = rapidHost;
    }

    const returnData = [];
    for (let i = 0; i < items.length; i++) {
      const operation = this.getNodeParameter("operation", i);
      let path = "/v1/models";
      let method = "GET";
      let body;

      if (operation === "calculateVram") {
        path = "/v1/calc/vram";
        method = "POST";
        body = {
          model_id: this.getNodeParameter("modelId", i),
          quantization: this.getNodeParameter("quantization", i),
          seq_len: this.getNodeParameter("seqLen", i),
          concurrency: this.getNodeParameter("concurrency", i),
          tp_size: this.getNodeParameter("tpSize", i),
        };
      } else if (operation === "optimizeDeployment" || operation === "analyzeBreakeven") {
        path = operation === "optimizeDeployment" ? "/v1/optimize/deployment" : "/v1/breakeven";
        method = "POST";
        body = {
          model_id: this.getNodeParameter("modelId", i),
          quantization: this.getNodeParameter("quantization", i),
          prompt_tokens: this.getNodeParameter("promptTokens", i),
          output_tokens: this.getNodeParameter("outputTokens", i),
          daily_requests: this.getNodeParameter("dailyRequests", i),
          peak_concurrency: this.getNodeParameter("peakConcurrency", i),
          mlops_overhead_monthly_usd: this.getNodeParameter("mlopsOverhead", i),
        };
      }

      const res = await fetch(`${baseUrl}${path}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
      });
      const text = await res.text();
      if (!res.ok) {
        throw new Error(`ComputeEcon HTTP ${res.status}: ${text}`);
      }
      returnData.push({ json: JSON.parse(text), pairedItem: { item: i } });
    }

    return [returnData];
  }
}

exports.ComputeEcon = ComputeEcon;
