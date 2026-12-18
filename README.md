# Vlaander MCP Server

[![Vlaander MCP connector](https://glama.ai/mcp/connectors/com.vlaander/catalog/badges/score.svg)](https://glama.ai/mcp/connectors/com.vlaander/catalog)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Official Model Context Protocol (MCP) server bridge for **[Vlaander LTD](https://www.vlaander.com/)** — discover Vlaander's 9 live source-code engineering engines, inspect reproducible benchmarks and licence terms, request quotes, and place keyless or instant **x402 USDC** orders on Polygon PoS.

- **Remote MCP endpoint (full):** `https://api.vlaander.com/mcp?src=github` (Streamable HTTP)
- **Remote MCP endpoint (read-only catalogue):** `https://api.vlaander.com/mcp/catalog?src=github`
- **REST API & OpenAPI:** `https://api.vlaander.com/v1/agent` · [openapi.json](https://api.vlaander.com/openapi.json)
- **LLM & Agent docs:** [llms.txt](https://www.vlaander.com/llms.txt) · [catalog.json](https://www.vlaander.com/catalog.json) · [Trust & Proof](https://www.vlaander.com/trust/)

---

## Try It Online on Glama

You can inspect Vlaander's MCP server on **[Glama](https://glama.ai/mcp/connectors/com.vlaander/catalog)** before installing:

- Browse the server's tool schemas and check its quality score
- Test the live server online using [MCP Inspector](https://glama.ai/mcp/inspector)

---

## Quick Start

No API key is required for reading the catalogue, checking licence terms, requesting quotes, or placing keyless orders.

### Direct Remote MCP (Recommended)

**Claude Code**
```bash
claude mcp add --transport http vlaander https://api.vlaander.com/mcp?src=github
```

**Cursor / VS Code / Windsurf (`mcp.json`)**
```json
{
  "mcpServers": {
    "vlaander": {
      "url": "https://api.vlaander.com/mcp?src=github"
    }
  }
}
```

**Claude.ai** — Add the custom connector URL `https://api.vlaander.com/mcp/catalog` under *Settings → Connectors* (or install **Vlaander engine catalogue** from the Claude directory).

### Local stdio Bridge via `npx` (Node.js ≥ 18, zero dependencies)

For clients that require a local stdio command (such as Claude Desktop or Cline):

**Claude Desktop / Cline (`claude_desktop_config.json` / `cline_mcp_settings.json`)**
```json
{
  "mcpServers": {
    "vlaander": {
      "command": "npx",
      "args": ["-y", "github:Vlaander-LTD/vlaander-mcp-server"]
    }
  }
}
```

For read-only mode (connects to `/mcp/catalog`):
```json
{
  "mcpServers": {
    "vlaander-readonly": {
      "command": "npx",
      "args": ["-y", "github:Vlaander-LTD/vlaander-mcp-server", "--readonly"]
    }
  }
}
```

Optional environment variables:
- `VLAANDER_MCP_URL` — override the remote endpoint URL
- `VLAANDER_API_KEY` — optional Bearer token for key-authenticated ordering

---

## Available Tools

| Tool | Endpoint | Description |
| --- | --- | --- |
| `list_engines` | Full & Read-only | List all Vlaander engines with stack, availability, and single-price USDC licence fees |
| `get_engine` | Full & Read-only | Full technical details, benchmarks, comparison pages, and public proof repo links for an engine |
| `get_licence_terms` | Full & Read-only | Read the current source-code Licence Agreement terms |
| `get_status` | Full & Read-only | Check live feature flags (ordering, keyless ordering, rate limits) |
| `request_quote` | Full & Read-only | Generate a structured USDC quote for one or more engines |
| `get_order_status` | Full & Read-only | Check the status of an existing order |
| `create_order` | Full (`/mcp`) | Place an order (keyless with buyer name, postal address & signatory email, or with an API key) |
| `request_instant_invoice` | Full (`/mcp`) | Issue an instant USDC invoice for x402 or on-chain Polygon settlement |
| `submit_usdc_payment` | Full (`/mcp`) | Submit a Polygon PoS USDC transaction hash for automatic on-chain verification |
| `ask_support` | Full (`/mcp`) | Ask Vlaander support about engines, licensing, or checkout |

---

## Engine Catalogue (One-Time Source-Code Licence, USDC on Polygon)

Nine engines are available now; BIO is on hold. USD is the reference price; Vlaander accepts **USDC on Polygon PoS** only.

| Code | Engine | Stack | Price (USDC) | Links |
| --- | --- | --- | ---: | --- |
| **CNG** | cNGN Stablecoin Settlement Hub | C++23 | $3,500 | [Product](https://www.vlaander.com/products/cng/) · [Benchmarks](https://www.vlaander.com/benchmarks/cng/) · [vs TigerBeetle](https://www.vlaander.com/compare/cng-vs-tigerbeetle/) |
| **MOB** | Mobile Origin Transaction Router | Elixir · Rust · C++ | $2,700 | [Product](https://www.vlaander.com/products/mob/) · [Benchmarks](https://www.vlaander.com/benchmarks/mob/) · [Proof Repo](https://github.com/Vlaander-LTD/mob-proof) |
| **SOV** | Sovereign Compliance Gateway (CBN Residency) | C++20 | $2,400 | [Product](https://www.vlaander.com/products/sov/) · [Benchmarks](https://www.vlaander.com/benchmarks/sov/) · [Proof Repo](https://github.com/Vlaander-LTD/sov-proof) |
| **HSM** | HSM Cryptographic Key Sharding Enclave (FROST) | C++20 | $1,900 | [Product](https://www.vlaander.com/products/hsm/) · [Benchmarks](https://www.vlaander.com/benchmarks/hsm/) |
| **AGT** | VLA-Agent — Telegram Sales Chatbot | TypeScript · Rust · Postgres | $1,900 | [Product](https://www.vlaander.com/products/agt/) |
| **PRI** | Prima Evidence — Proof of Authorship | TypeScript · Python | $1,700 | [Product](https://www.vlaander.com/products/pri/) · [Proof Repo](https://github.com/Vlaander-LTD/pri-proof) |
| **ORB** | Orbital Mesh Routing Engine | C++17 | $1,700 | [Product](https://www.vlaander.com/products/orb/) |
| **KIN** | Kinematics Core — 3D Differentiable ORCA | C++20 | $1,600 | [Product](https://www.vlaander.com/products/kin/) · [Benchmarks](https://www.vlaander.com/benchmarks/kin/) · [vs RVO2-3D](https://www.vlaander.com/compare/kin-vs-rvo2-3d/) · [Proof Repo](https://github.com/Vlaander-LTD/kin-proof) |
| **ORC** | Orchestration Serialization Engine | Rust | $1,550 | [Product](https://www.vlaander.com/products/orc/) |
| **BIO** | Bioinformatics Pattern Matching Engine | C++20 | $1,550 *(on hold)* | [Product](https://www.vlaander.com/products/bio/) |

---

## Keyless Ordering & Instant x402 USDC Payments

1. **Keyless ordering (live):** Call `create_order` on `https://api.vlaander.com/mcp` with no API key by providing the buyer's legal name (company or individual), postal address, and authorised signatory's email. Vlaander emails the signatory a link to sign and pay the USDC invoice on Polygon PoS.
2. **Ordinary USDC invoices (live):** Each invoice carries the exact engine price in USDC on Polygon PoS (plus 1–99 cents unique invoice disambiguation) and auto-verifies on-chain.
3. **Instant x402 USDC payments (live):** Agents with a Polygon USDC wallet can pay an issued invoice directly over HTTP using the **x402** payment protocol via Polygon's facilitator.

See [How It Works](https://www.vlaander.com/how-it-works/) and [Trust & Disclosure](https://www.vlaander.com/trust/) for full details.

## License

MIT — see [LICENSE](LICENSE).
