# Minimal image for directory build checks (e.g. Glama). Zero npm dependencies.
FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY bin ./bin
USER node
ENTRYPOINT ["node", "bin/vlaander-mcp.mjs"]
