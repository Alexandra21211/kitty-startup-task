FROM node:24-alpine

WORKDIR /app

COPY package.json ./
RUN npm install

COPY frontend.ts index.jade ./
RUN npx tsc frontend.ts --target ES2020 --module commonjs

EXPOSE 3000

CMD ["node", "frontend.js"]