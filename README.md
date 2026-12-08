# n8n-nodes-computeecon

Official **n8n Community Node** for [ComputeEcon](https://computeecon.com): automate deterministic AI GPU VRAM sizing (including Blackwell `NVFP4`), Agentic/Reasoning workload economics, Hybrid Baseline-GPU + API Spike Overflow optimization, live AI Compute Price Index benchmarks, and cost-drift alerts inside n8n.

- **Interactive Web Lab:** https://computeecon.com
- **Live AI Compute Price Index:** https://computeecon.com/index/
- **Get a Free API Key (100 calls/mo free):** https://rapidapi.com/TLILIMansour/api/computeecon-ai-gpu-llm-economics

## Installation in n8n

1. Open **Settings -> Community Nodes** in your n8n instance.
2. Click **Install** and enter `n8n-nodes-computeecon`.
3. Add **ComputeEcon RapidAPI** credentials using your free or paid RapidAPI key.

## Supported Operations
- **Optimize Deployment & Break-Even** (`POST /v1/optimize/deployment`, includes 1-click `vLLM`/`SGLang`/`Docker` deploy configs)
- **Optimize Hybrid Split (GPU + API Overflow)** (`POST /v1/optimize/hybrid`)
- **Analyze Break-Even Only** (`POST /v1/breakeven`)
- **Calculate VRAM** (`POST /v1/calc/vram`, supports `nvfp4`)
- **Get AI Compute Market Index** (`GET /v1/market/index`)
- **List Supported Models** (`GET /v1/models`)

## Included Free Workflow Templates (`templates/`)
1. `templates/ai-agency-auto-quoter.json`: Receive client LLM traffic specs via webhook and auto-generate a GPU vs. API cost proposal.
2. `templates/weekly-gpu-price-drop-slack-alert.json`: Run a weekly Monday 9AM FinOps check to alert `#ml-infra` whenever self-hosting or a new GPU beats your current setup.
3. `templates/hybrid-cost-drift-slack-alert.json`: Run a daily FinOps cost-drift check and alert `#ml-infra` whenever a Hybrid Baseline GPU + API Spike Overflow architecture saves >=10% over pure stacks.

## License
MIT
