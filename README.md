# tui-starter

A barebones CLI AI Agent harness built with TypeScript, Bun, and the `@google/genai` SDK.

## Features (Current)
- Support for multiple LLM providers (Gemini, OpenAI, Anthropic, xAI).
- Basic tool calling loop (`readFile`, `writeFile`, `listFile`).
- Conversation history tracking stored locally.
- Safe `db.json` handling (automatically creates a new db if none exists, keeping your API keys out of source control).

## Installation

To install dependencies:

```bash
bun install
```

## Usage

You can run the CLI tool using `bun run cli.ts <command>`.

### 1. View Models
List all supported providers and their models:
```bash
bun run cli.ts models
```

### 2. Login to a Provider
Save your API key for a specific provider (e.g., `gemini`):
```bash
bun run cli.ts providers login -p gemini -a "YOUR_API_KEY_HERE"
```

### 3. Set the Default Provider
Tell the CLI which provider and model to use for the agent:
```bash
bun run cli.ts providers setprovider -p gemini -m gemini-2.5-pro
```

### 4. Run the Agent
Run the agent with a prompt. The agent has tools to read and write to your local filesystem.
```bash
bun run cli.ts agent -p "List all the files in this directory and write their names into a file called files.txt"
```

## Security Note
API keys and local conversation history are stored locally in a `config/db.json` file. This file is included in `.gitignore` to prevent accidentally committing your secret tokens to GitHub.

---
*This project was created using `bun init` in bun v1.3.9. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.*
# AI-agent-harness
