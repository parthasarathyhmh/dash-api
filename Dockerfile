FROM node:20-alpine as dev

WORKDIR /usr/src/app
COPY package*.json ./

RUN npm ci
COPY . .

RUN npm run build

FROM node:20-alpine as prod

RUN addgroup ertm && \
  adduser \
  --disabled-password \
  --gecos "" \
  --no-create-home \
  -G ertm \
  ertm

ENV NODE_ENV=production

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm ci

COPY --from=dev /usr/src/app/dist/ ./dist

USER ertm

CMD ["node", "dist/src/main"] 
