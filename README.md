# Seedance 3.0 MCP Server

An open-source Model Context Protocol (MCP) server for structured prompt engineering, camera presets, and multi-shot storyboard workflows with **[Seedance 3.0](https://seedance3ai.video/)**.

## Features

- **`build_seedance_prompt`**: Generates structured text-to-video and image-to-video prompts with consistent subject, camera motion, and native audio cues.
- **`list_seedance_presets`**: Returns production-ready 4K cinematic, vertical short, and product showcase presets.

## Usage

```json
{
  "mcpServers": {
    "seedance-3": {
      "command": "npx",
      "args": ["-y", "seedance-3-mcp"]
    }
  }
}
```

## Links

- Official Website: [Seedance 3.0](https://seedance3ai.video/)
- Documentation: [Seedance 3.0 Docs](https://github.com/Jennifer249/seedance-3-ai)
