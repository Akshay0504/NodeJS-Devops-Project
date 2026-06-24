FROM node:18-alpine

WORKDIR /app

RUN addgroup -S appgroup && adduser appuser -S appuser -G appgroup

# Install http-server to serve static files
RUN npm install -g http-server

COPY . .

RUN chown -R appuser:appgroup /app

USER appuser

EXPOSE 3000

CMD ["http-server", "-p", "3000", "-c-1"]
