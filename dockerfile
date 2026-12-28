FROM node:alpine AS builder 

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build 

FROM nginx:alpine 

COPY --from=builder /app/dist /user/share/nginx/html

CMD ["nginx", "-g", "deamon off;"]
