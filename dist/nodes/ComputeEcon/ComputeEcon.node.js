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
              action: "Rank cloud GPUs vs serverless APIs, solve break-even & compile vLLM/SGLang configs",
            },
            {
              name: "Optimize Hybrid Split (GPU + API Overflow)",
              value: "optimizeHybrid",
              action: "Solve optimal 24/7 baseline GPU + serverless API peak-spike overflow split",
            },
            {
              name: "Analyze Break-Even Only",
              value: "analyzeBreakeven",
              action: "Solve exact self-host vs API crossover volume",
            },
            {
              name: "Calculate VRAM",
              value: "calculateVram",
              action: "Calculate exact Dense/MoE GQA/MLA VRAM breakdown (including Blackwell NVFP4)",
            },
            {
              name: "Get AI Compute Market Index",
              value: "getMarketIndex",
              action: "Fetch live aggregated GPU $/hr tiers and blended serverless API $/1M index",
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
            show: { operation: ["optimizeDeployment", "optimizeHybrid", "analyzeBreakeven", "calculateVram"] },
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
            { name: "NVFP4 (Blackwell 4-bit)", value: "nvfp4" },
            { name: "FP16", value: "fp16" },
            { name: "BF16", value: "bf16" },
            { name: "INT8", value: "int8" },
            { name: "Q6_K", value: "q6_k" },
            { name: "Q4_K_M", value: "q4_k_m" },
            { name: "INT4 AWQ", value: "int4_awq" },
          ],
          default: "fp8",
          displayOptions: {
            show: { operation: ["optimizeDeployment", "optimizeHybrid", "analyzeBreakeven", "calculateVram"] },
          },
        },
        {
          displayName: "Prompt Tokens",
          name: "promptTokens",
          type: "number",
          default: 2000,
          displayOptions: { show: { operation: ["optimizeDeployment", "optimizeHybrid", "analyzeBreakeven"] } },
        },
        {
          displayName: "Output Tokens",
          name: "outputTokens",
          type: "number",
          default: 500,
          displayOptions: { show: { operation: ["optimizeDeployment", "optimizeHybrid", "analyzeBreakeven"] } },
        },
        {
          displayName: "Daily Requests",
          name: "dailyRequests",
          type: "number",
          default: 25000,
          displayOptions: { show: { operation: ["optimizeDeployment", "optimizeHybrid", "analyzeBreakeven"] } },
        },
        {
          displayName: "Peak Concurrency",
          name: "peakConcurrency",
          type: "number",
          default: 8,
          displayOptions: { show: { operation: ["optimizeDeployment", "optimizeHybrid", "analyzeBreakeven"] } },
        },
        {
          displayName: "Peak-to-Average Ratio",
          name: "peakToAvgRatio",
          type: "number",
          default: 2.5,
          description: "Diurnal peak-to-average traffic spike multiplier",
          displayOptions: { show: { operation: ["optimizeDeployment", "optimizeHybrid", "analyzeBreakeven"] } },
        },
        {
          displayName: "Monthly MLOps Overhead (USD)",
          name: "mlopsOverhead",
          type: "number",
          default: 0,
          description: "Optional monthly SRE/DevOps labor added to self-hosted GPU TCO",
          displayOptions: { show: { operation: ["optimizeDeployment", "optimizeHybrid", "analyzeBreakeven"] } },
        },
        {
          displayName: "Agent Turns per Task",
          name: "agentTurns",
          type: "number",
          default: 1,
          description: "Multi-turn agentic loop depth (1 = single turn; >1 models quadratic context growth)",
          displayOptions: { show: { operation: ["optimizeDeployment", "optimizeHybrid", "analyzeBreakeven"] } },
        },
        {
          displayName: "Reasoning Token Multiplier",
          name: "reasoningTokenMultiplier",
          type: "number",
          default: 1.0,
          description: "Hidden chain-of-thought output multiplier (e.g. 3.0 for DeepSeek-R1 / Qwen3 thinking)",
          displayOptions: { show: { operation: ["optimizeDeployment", "optimizeHybrid", "analyzeBreakeven"] } },
        },
        {
          displayName: "Enable vLLM Prefix Caching",
          name: "enablePrefixCaching",
          type: "boolean",
          default: true,
          description: "Enable Automatic Prefix Caching (APC) prefill speedup",
          displayOptions: { show: { operation: ["optimizeDeployment", "optimizeHybrid", "analyzeBreakeven"] } },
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

      if (operation === "getMarketIndex") {
        path = "/v1/market/index";
        method = "GET";
      } else if (operation === "calculateVram") {
        path = "/v1/calc/vram";
        method = "POST";
        body = {
          model_id: this.getNodeParameter("modelId", i),
          quantization: this.getNodeParameter("quantization", i),
          seq_len: this.getNodeParameter("seqLen", i),
          concurrency: this.getNodeParameter("concurrency", i),
          tp_size: this.getNodeParameter("tpSize", i),
        };
      } else if (
        operation === "optimizeDeployment" ||
        operation === "optimizeHybrid" ||
        operation === "analyzeBreakeven"
      ) {
        path =
          operation === "optimizeDeployment"
            ? "/v1/optimize/deployment"
            : operation === "optimizeHybrid"
              ? "/v1/optimize/hybrid"
              : "/v1/breakeven";
        method = "POST";
        body = {
          model_id: this.getNodeParameter("modelId", i),
          quantization: this.getNodeParameter("quantization", i),
          prompt_tokens: this.getNodeParameter("promptTokens", i),
          output_tokens: this.getNodeParameter("outputTokens", i),
          daily_requests: this.getNodeParameter("dailyRequests", i),
          peak_concurrency: this.getNodeParameter("peakConcurrency", i),
          peak_to_avg_ratio: this.getNodeParameter("peakToAvgRatio", i, 2.5),
          mlops_overhead_monthly_usd: this.getNodeParameter("mlopsOverhead", i),
          agent_turns: this.getNodeParameter("agentTurns", i, 1),
          reasoning_token_multiplier: this.getNodeParameter("reasoningTokenMultiplier", i, 1.0),
          enable_prefix_caching: this.getNodeParameter("enablePrefixCaching", i, true),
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
