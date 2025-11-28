# ---------- Frontend Dockerfile ----------
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all frontend source code
COPY . .

# Build the React app
RUN npm run build

# Expose Vite preview port (default 5173)
EXPOSE 5173

# Run production build
CMD ["npm", "run", "preview"]
