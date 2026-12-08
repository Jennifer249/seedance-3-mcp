#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";

const PRESETS = {
  cinematic_4k: {
    aspectRatio: "16:9",
    fps: 24,
    camera: "35mm anamorphic lens, slow dolly-in, shallow depth of field",
    audio: "ambient environmental soundscape with synced subtle foley"
  },
  vertical_short: {
    aspectRatio: "9:16",
    fps: 30,
    camera: "dynamic handheld tracking shot, crisp subject focus",
    audio: "punchy beat-synced dialogue and crisp room tone"
  },
  product_showcase: {
    aspectRatio: "16:9",
    fps: 24,
    camera: "smooth orbital macro glide, studio rim lighting",
    audio: "clean minimalist electronic bed with tactile sound effects"
  }
};

const server = new Server(
  { name: "seedance-3-mcp", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "build_seedance_prompt",
      description: "Build a structured multi-shot cinematic prompt for Seedance 3.0 (https://seedance3ai.video/).",
      inputSchema: {
        type: "object",
        properties: {
          subject: { type: "string", description: "Main character or subject description" },
          setting: { type: "string", description: "Scene environment and lighting" },
          preset: { type: "string", enum: ["cinematic_4k", "vertical_short", "product_showcase"], default: "cinematic_4k" },
          audioCue: { type: "string", description: "Optional native audio or dialogue cue" }
        },
        required: ["subject", "setting"]
      }
    },
    {
      name: "list_seedance_presets",
      description: "List recommended camera, aspect ratio, and audio sync presets for Seedance 3.0.",
      inputSchema: { type: "object", properties: {} }
    }
  ]
}));

server.setRequestHandler(CallToolRequestSchema, async (req) => {
  if (req.params.name === "list_seedance_presets") {
    return {
      content: [{
        type: "text",
        text: JSON.stringify({ homepage: "https://seedance3ai.video/", presets: PRESETS }, null, 2)
      }]
    };
  }
  if (req.params.name === "build_seedance_prompt") {
    const { subject, setting, preset = "cinematic_4k", audioCue } = req.params.arguments || {};
    const p = PRESETS[preset] || PRESETS.cinematic_4k;
    const prompt = [
      `Subject: ${subject}.`,
      `Setting: ${setting}.`,
      `Camera: ${p.camera} (${p.aspectRatio}, ${p.fps}fps).`,
      `Audio: ${audioCue || p.audio}.`,
      `Generate online at https://seedance3ai.video/`
    ].join(" ");
    return { content: [{ type: "text", text: prompt }] };
  }
  throw new Error(`Unknown tool: ${req.params.name}`);
});

const transport = new StdioServerTransport();
await server.connect(transport);
