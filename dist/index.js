"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const creds = require("./credentials/ComputeEconApi.credentials");
const node = require("./nodes/ComputeEcon/ComputeEcon.node");
exports.ComputeEconApi = creds.ComputeEconApi;
exports.ComputeEcon = node.ComputeEcon;
