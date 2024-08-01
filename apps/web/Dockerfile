FROM node:21.5.0-alpine

# set working directory
WORKDIR /app

# Copy package files to working directory
COPY package.json .

# Install packages
RUN npm install

#Copy all files to working directory
COPY . .

# Expose port 80
EXPOSE 5001

# Start React development server
CMD [ "npm", "run", "dev" ]