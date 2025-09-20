# Etapa 1: build
FROM node:18 AS builder

WORKDIR /app

# Instala pnpm
RUN npm install -g pnpm

# Copia package.json e lockfile e instala dependências
COPY package.json pnpm-lock.yaml ./
RUN pnpm install

# Copia todo o código
COPY . .

# Build NestJS
RUN pnpm run build

# Etapa 2: produção
FROM node:18-alpine

WORKDIR /app

# Instala pnpm e bash
RUN apk add --no-cache bash
RUN npm install -g pnpm

# Copia apenas o necessário do builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package.json pnpm-lock.yaml ./

# Start do NestJS
CMD ["node", "dist/src/main.js"]
