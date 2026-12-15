FROM node:24-alpine

RUN apk add --no-cache nginx

WORKDIR /app

COPY package.json ./
RUN npm install

COPY frontend.ts index.jade ./
RUN npx tsc frontend.ts --target ES2020 --module commonjs

COPY nginx.conf /etc/nginx/http.d/default.conf

EXPOSE 80

CMD umask 000 && rm -f /tmp/frontend.sock && nginx && exec node frontend.js