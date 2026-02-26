# Step 1 Build Angular
FROM node:20 as build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build -- --configuration production


# Step 2 Serve using Nginx
FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/angular-demo /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]