# syntax=docker/dockerfile:1.7
# Oja landing site: multi-stage build -> small non-root runtime (Next.js standalone output).
# Build:  docker build -t oja-landing --build-arg NEXT_PUBLIC_MARKETPLACE_URL=... --build-arg NEXT_PUBLIC_WORKER_PORTAL_URL=... --build-arg NEXT_PUBLIC_SUPPORT_EMAIL=... --build-arg NEXT_PUBLIC_LEGAL_FINAL=... .
# Run:    docker run -p 3000:3000 oja-landing

FROM node:22-bookworm-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-bookworm-slim AS build
WORKDIR /app
ARG NEXT_PUBLIC_MARKETPLACE_URL
ARG NEXT_PUBLIC_WORKER_PORTAL_URL
ARG NEXT_PUBLIC_SUPPORT_EMAIL
ARG NEXT_PUBLIC_LEGAL_FINAL
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN mkdir -p public && npm run build

FROM node:22-bookworm-slim AS runtime
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends tini curl && rm -rf /var/lib/apt/lists/*
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD curl -fsS "http://127.0.0.1:${PORT}/" -o /dev/null || exit 1
ENTRYPOINT ["/usr/bin/tini", "--"]
CMD ["node", "server.js"]
