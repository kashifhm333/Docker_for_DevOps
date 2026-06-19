FROM node:alpine

WORKDIR /app

# 1. Copy package files
COPY package*.json ./

# 2. Install dependencies
RUN npm install

# 3. ADD THIS LINE: Copy your actual code (index.js, etc.)
COPY . .

EXPOSE 3000

CMD [ "node", "index.js" ]