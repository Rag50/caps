# syntax=docker/dockerfile:1.5

FROM node:20-slim AS base

# Dependencies
FROM base AS deps
WORKDIR /app

# Install PNPM once
RUN npm install -g pnpm

# Cache node_modules
COPY package.json pnpm-lock.yaml* ./
RUN --mount=type=cache,target=/root/.pnpm-store pnpm install --frozen-lockfile

# Builder
FROM base AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1

RUN pnpm build

# Runner
FROM node:20-slim AS runner
WORKDIR /app
ENV NODE_ENV=production

# User
RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000
ENV PORT=3000

CMD ["node", "server.js"]
