# syntax=docker/dockerfile:1
# The free host's image (render.yaml): one Node process serves the API and the built site, since
# Render runs a single container per service. The VPS keeps nginx in front (deploy/compose.yml).
# Build context is the repository root.

FROM node:24-alpine AS build
ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN corepack enable
WORKDIR /repo
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm fetch
COPY . .
RUN pnpm install --offline --frozen-lockfile --filter @dmi/server... --filter @dmi/web...
# Tests and lint run in CI; the image only packages.
RUN pnpm --filter @dmi/web build \
    && pnpm --filter @dmi/server build \
    && pnpm --filter @dmi/server deploy --prod --legacy /out

FROM node:24-alpine
WORKDIR /app
# Render hands in PORT; behind its proxy the cookies travel over HTTPS only.
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    TRUST_PROXY=true \
    SECURE_COOKIES=true \
    WEB_ROOT=/app/web
COPY --from=build --chown=node:node /out ./
COPY --from=build --chown=node:node /repo/apps/web/dist ./web
USER node
CMD ["node", "dist/main.mjs"]
