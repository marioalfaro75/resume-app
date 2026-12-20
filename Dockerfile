# syntax=docker/dockerfile:1
FROM node:24.17.0-alpine3.23 AS base
WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

FROM base AS prod-deps
RUN npm install --omit=dev

FROM base AS build-deps
RUN npm install

FROM build-deps AS build
COPY . .
# Contact details come in as build secrets so they never land in an image layer
RUN --mount=type=secret,id=contact_email --mount=type=secret,id=contact_phone \
    CONTACT_EMAIL="$(cat /run/secrets/contact_email 2>/dev/null || true)" \
    CONTACT_PHONE="$(cat /run/secrets/contact_phone 2>/dev/null || true)" \
    npm run build

FROM base AS runtime
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist

ENV HOST=0.0.0.0
ENV PORT=8080
EXPOSE 8080
CMD ["node", "./dist/server/entry.mjs"]
