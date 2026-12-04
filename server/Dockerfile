FROM node:24-bookworm-slim

# Install LibreOffice and fonts for document conversion
RUN apt-get update && apt-get install -y --no-install-recommends \
    libreoffice-writer \
    libreoffice-calc \
    libreoffice-impress \
    fonts-liberation \
    fonts-dejavu-core \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install Node.js dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy backend source code
COPY . .

ENV NODE_ENV=production

EXPOSE 5000

CMD ["npm", "start"]
