# Build stage
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --silent
COPY . .

RUN npx ng build --configuration production --no-progress --output-path=dist/weather-app

# Runtime stage
FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*


COPY --from=build /app/dist/weather-app/browser /usr/share/nginx/html/app_build
RUN mv /usr/share/nginx/html/app_build/* /usr/share/nginx/html/ \
	&& rmdir /usr/share/nginx/html/app_build || true
    
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
