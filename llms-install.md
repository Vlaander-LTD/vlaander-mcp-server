# Installing Vlaander MCP Server

This server provides two zero-setup connection methods. No API key is required to browse engines, read licence terms, request quotes, or place keyless orders.

## Option 1: Direct Remote Streamable HTTP (Recommended)

If your MCP client supports remote Streamable HTTP servers, add the URL directly:

```json
{
  "mcpServers": {
    "vlaander": {
      "url": "https://api.vlaander.com/mcp?src=github"
    }
  }
}
```

For read-only access (catalogue, benchmarks, licence terms, and quotes only), use:
`https://api.vlaander.com/mcp/catalog?src=github`

## Option 2: Local stdio Bridge via npx (Node.js >= 18)

If your MCP client requires a local stdio command:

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

Pass `"--readonly"` in `args` to connect to the read-only catalogue endpoint.

## Verification

Once connected, call `list_engines` or `get_status` to confirm the connection is active.
