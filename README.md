# n8n-nodes-computeecon

Official **n8n Community Node** for [ComputeEcon](https://computeecon.com) — automate deterministic AI GPU VRAM sizing, cloud GPU price optimization, and Self-Host vs. Serverless LLM API break-even alerts inside n8n.

- **Interactive Web Lab:** https://computeecon.com
- **Get a Free API Key (100 calls/mo free):** https://rapidapi.com/TLILIMansour/api/computeecon-ai-gpu-llm-economics

## Installation in n8n

1. Open **Settings -> Community Nodes** in your n8n instance.
2. Click **Install** and enter `n8n-nodes-computeecon`.
3. Add **ComputeEcon RapidAPI** credentials using your free or paid RapidAPI key.

## Supported Operations
- **Optimize Deployment & Break-Even** (`POST /v1/optimize/deployment`)
- **Analyze Break-Even Only** (`POST /v1/breakeven`)
- **Calculate VRAM** (`POST /v1/calc/vram`)
- **List Supported Models** (`GET /v1/models`)

## Included Free Workflow Templates (`templates/`)
1. `templates/ai-agency-auto-quoter.json` — Receive client LLM traffic specs via webhook and auto-generate a GPU vs. API cost proposal.
2. `templates/weekly-gpu-price-drop-slack-alert.json` — Run a weekly Monday 9AM FinOps check to alert `#ml-infra` whenever self-hosting or a new GPU beats your current setup.

## License
MIT
