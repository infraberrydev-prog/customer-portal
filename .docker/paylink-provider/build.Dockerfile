FROM node:21.5.0-alpine as build

# set working directory
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
RUN npm run build
FROM node:21.5.0-alpine

# Use a base image with Nginx for serving the application
FROM nginx:alpine

# Copy the built React application to the Nginx html directory
# COPY --from=0 /app/build /usr/share/nginx/html
COPY --from=build /app/dist /usr/share/nginx/html
# Expose port 80
EXPOSE 80

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"]