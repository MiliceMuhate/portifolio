# Frontend: build dos assets com Vite, servidos por Nginx.
# VITE_API_URL vazio -> a app chama /api/... (mesma origem), e o Nginx
# faz proxy para o backend. Assim não é preciso CORS nem saber o
# endereço do backend em produção.
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG VITE_API_URL=
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf
