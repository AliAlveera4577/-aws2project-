# Use Node.js LTS
FROM node:18

# Set working directory
WORKDIR /app

# Copy package files first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy rest of the code
COPY . .

# Expose the port ECS/ALB will connect to
EXPOSE 5000

# Start the backend
CMD ["npm", "start"]


