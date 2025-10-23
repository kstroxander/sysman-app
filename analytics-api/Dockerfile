ARG NODE_VERSION=22.19.0-alpine

FROM node:${NODE_VERSION} AS builder

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .

EXPOSE 80
CMD ["npm", "start"]