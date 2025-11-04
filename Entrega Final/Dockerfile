
FROM node:18-alpine AS builder


RUN apk add --no-cache python3 make g++

WORKDIR /usr/src/app


COPY package.json package-lock.json ./


RUN npm install


COPY . .

FROM node:18-alpine

WORKDIR /usr/src/app

COPY --from=builder /usr/src/app/node_modules ./node_modules


COPY package.json .
COPY src ./src


COPY .env ./.env


EXPOSE 8080

CMD [ "npm", "start" ]