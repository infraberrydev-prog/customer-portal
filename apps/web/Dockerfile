FROM 415619346434.dkr.ecr.ap-southeast-1.amazonaws.com/node:21.5.0-alpine

# set working directory
WORKDIR /app

# Copy package files to working directory
COPY package.json .

RUN npm install -g serve
RUN npm install - dotenv
COPY . .

RUN npm run build 
#Copy all files to working directory

CMD ["serve", "-s", "dist", "-l", "5001"]