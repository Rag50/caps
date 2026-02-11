FROM node:20-slim AS base

# ------------------------------
# 1. Dependencies Stage
# ------------------------------
FROM base AS deps
WORKDIR /app

RUN npm install -g pnpm

# Install dependencies (cached)
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile

# ------------------------------
# 2. Build Stage
# ------------------------------
FROM base AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1

RUN pnpm build

# ------------------------------
# 3. Runtime Stage
# ------------------------------
FROM node:20-slim AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system nodejs && adduser --system nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
