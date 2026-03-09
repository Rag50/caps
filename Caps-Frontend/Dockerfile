FROM node:20-slim AS base

# Install pnpm ONCE for all stages
RUN npm install -g pnpm

# ------------------------------
# 1. Dependencies Stage
# ------------------------------
FROM base AS deps
WORKDIR /app

COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile

# ------------------------------
# 2. Builder Stage
# ------------------------------
FROM base AS builder
WORKDIR /app

COPY . .
# Install deps again (cached because lockfile same)
RUN pnpm install --frozen-lockfile

ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm build

# ------------------------------
# 3. Runner Stage
# ------------------------------
FROM node:20-slim AS runner
WORKDIR /app

ENV NODE_ENV=production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
CMD ["node", "server.js"]
