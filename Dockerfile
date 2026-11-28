# ─── Spotlyn Cleaning Services — multi-stage production image ────────────────
# deps → build → runner, Next.js standalone output, non-root, port 3000.

# 1) deps — install production + build dependencies
FROM node:22-alpine AS deps
WORKDIR /app
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json* ./
RUN npm ci

# 2) build — compile the Next.js standalone bundle
FROM node:22-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1

# NEXT_PUBLIC_* values are inlined at BUILD time, so they must be passed as
# build args (docker compose feeds these from .env — see docker-compose.yml).
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_PHONE
ARG NEXT_PUBLIC_CONTACT_EMAIL
ARG NEXT_PUBLIC_CITY
ARG NEXT_PUBLIC_STATE
ARG NEXT_PUBLIC_BUSINESS_HOURS
ARG NEXT_PUBLIC_SERVICE_AREAS
ARG NEXT_PUBLIC_MAP_QUERY
ARG NEXT_PUBLIC_FACEBOOK_URL
ARG NEXT_PUBLIC_INSTAGRAM_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_PHONE=$NEXT_PUBLIC_PHONE \
    NEXT_PUBLIC_CONTACT_EMAIL=$NEXT_PUBLIC_CONTACT_EMAIL \
    NEXT_PUBLIC_CITY=$NEXT_PUBLIC_CITY \
    NEXT_PUBLIC_STATE=$NEXT_PUBLIC_STATE \
    NEXT_PUBLIC_BUSINESS_HOURS=$NEXT_PUBLIC_BUSINESS_HOURS \
    NEXT_PUBLIC_SERVICE_AREAS=$NEXT_PUBLIC_SERVICE_AREAS \
    NEXT_PUBLIC_MAP_QUERY=$NEXT_PUBLIC_MAP_QUERY \
    NEXT_PUBLIC_FACEBOOK_URL=$NEXT_PUBLIC_FACEBOOK_URL \
    NEXT_PUBLIC_INSTAGRAM_URL=$NEXT_PUBLIC_INSTAGRAM_URL

RUN npm run build

# 3) runner — minimal runtime image
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Non-root user
RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

# Copy the standalone server, static assets, and public files
COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=build --chown=nextjs:nodejs /app/public ./public

USER nextjs
EXPOSE 3000

CMD ["node", "server.js"]
