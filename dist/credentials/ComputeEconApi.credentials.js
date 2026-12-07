"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComputeEconApi = void 0;

class ComputeEconApi {
  constructor() {
    this.name = "computeEconApi";
    this.displayName = "ComputeEcon RapidAPI";
    this.documentationUrl =
      "https://rapidapi.com/TLILIMansour/api/computeecon-ai-gpu-llm-economics";
    this.properties = [
      {
        displayName: "RapidAPI Key",
        name: "rapidApiKey",
        type: "string",
        typeOptions: { password: true },
        default: "",
        required: true,
        description:
          "Get a free API key (100 calls/mo) or Team plan at https://rapidapi.com/TLILIMansour/api/computeecon-ai-gpu-llm-economics",
      },
      {
        displayName: "RapidAPI Host",
        name: "rapidApiHost",
        type: "string",
        default: "computeecon-ai-gpu-llm-economics.p.rapidapi.com",
        required: true,
      },
      {
        displayName: "Custom API Base URL (Optional)",
        name: "customBaseUrl",
        type: "string",
        default: "",
        required: false,
        description: "Leave blank to route through RapidAPI automatically.",
      },
    ];
  }
}

exports.ComputeEconApi = ComputeEconApi;
