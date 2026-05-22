FROM node:22-alpine AS deps
WORKDIR /app

COPY package.json yarn.lock ./
RUN HUSKY=0 yarn install --frozen-lockfile

FROM deps AS builder
COPY . .
RUN yarn build

FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

COPY package.json yarn.lock ./
RUN HUSKY=0 yarn install --frozen-lockfile --production=true && yarn cache clean

COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/main.js"]
