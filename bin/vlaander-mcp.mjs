#!/usr/bin/env node
/**
 * Vlaander MCP stdio-to-Streamable-HTTP bridge.
 *
 * Connects any stdio MCP client (Claude Desktop, Cursor, Cline, VS Code, Windsurf)
 * to Vlaander's hosted Streamable HTTP MCP server at https://api.vlaander.com/mcp.
 *
 * Options:
 *   --readonly          Connect to the read-only catalogue endpoint (/mcp/catalog)
 *   --url <endpoint>    Override the remote MCP endpoint URL
 *
 * Environment variables:
 *   VLAANDER_MCP_URL    Override the remote MCP endpoint URL
 *   VLAANDER_API_KEY    Optional Bearer token (not needed for reads or keyless ordering)
 */

import readline from "node:readline";

const args = process.argv.slice(2);
let readonlyMode = false;
let cliUrl = "";

for (let i = 0; i < args.length; i++) {
  if (args[i] === "--readonly") {
    readonlyMode = true;
  } else if (args[i] === "--url" && args[i + 1]) {
    cliUrl = args[++i];
  } else if (args[i] === "--help" || args[i] === "-h") {
    process.stderr.write(
      "Usage: vlaander-mcp [--readonly] [--url <endpoint>]\n" +
      "Default endpoint: https://api.vlaander.com/mcp?src=github\n" +
      "Read-only endpoint: https://api.vlaander.com/mcp/catalog?src=github\n"
    );
    process.exit(0);
  }
}

const DEFAULT_FULL_URL = "https://api.vlaander.com/mcp?src=github";
const DEFAULT_READONLY_URL = "https://api.vlaander.com/mcp/catalog?src=github";
const endpoint =
  cliUrl ||
  process.env.VLAANDER_MCP_URL ||
  (readonlyMode ? DEFAULT_READONLY_URL : DEFAULT_FULL_URL);

const apiKey = process.env.VLAANDER_API_KEY || "";
let sessionId = "";

function emit(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

async function forwardMessage(rawLine) {
  let parsed;
  try {
    parsed = JSON.parse(rawLine);
  } catch {
    emit({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error: invalid JSON on stdin" },
    });
    return;
  }

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "User-Agent": "vlaander-mcp-server/1.0.0",
  };
  if (sessionId) headers["Mcp-Session-Id"] = sessionId;
  if (apiKey) headers["Authorization"] = `Bearer ${apiKey}`;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(parsed),
    });

    const newSession = res.headers.get("mcp-session-id");
    if (newSession) sessionId = newSession;

    if (res.status === 202 || res.status === 204) {
      return;
    }

    const contentType = res.headers.get("content-type") || "";
    const text = await res.text();

    if (!res.ok) {
      if (parsed.id !== undefined) {
        emit({
          jsonrpc: "2.0",
          id: parsed.id,
          error: {
            code: -32000,
            message: `Remote MCP HTTP ${res.status}: ${text.slice(0, 300)}`,
          },
        });
      }
      return;
    }

    if (contentType.includes("text/event-stream")) {
      for (const block of text.split(/\r?\n\r?\n/)) {
        const dataLines = block
          .split(/\r?\n/)
          .filter((l) => l.startsWith("data:"))
          .map((l) => l.slice(5).trim());
        if (dataLines.length > 0) {
          const payload = dataLines.join("\n");
          if (payload) process.stdout.write(payload + "\n");
        }
      }
      return;
    }

    if (text.trim()) {
      process.stdout.write(text.trim() + "\n");
    }
  } catch (err) {
    if (parsed.id !== undefined) {
      emit({
        jsonrpc: "2.0",
        id: parsed.id,
        error: {
          code: -32603,
          message: `Bridge transport error: ${err?.message || String(err)}`,
        },
      });
    }
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
let chain = Promise.resolve();

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  chain = chain.then(() => forwardMessage(trimmed));
});

rl.on("close", () => {
  chain.finally(() => process.exit(0));
});
