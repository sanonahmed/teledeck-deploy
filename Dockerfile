FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0
COPY app/ ./
RUN mkdir -p .next/static/media \
 && npm install --omit=dev --no-audit --no-fund \
 && for f in $(find node_modules/@fontsource-variable -name 'dm-sans-latin-wght-normal.woff2' | head -1); do cp "$f" .next/static/media/dm-sans-latin-wght-normal.0tm8u-h63rec8.woff2; done \
 && for f in $(find node_modules/@fontsource-variable -name 'dm-sans-latin-ext-wght-normal.woff2' | head -1); do cp "$f" .next/static/media/dm-sans-latin-ext-wght-normal.0hiocdn10l05a.woff2; done
EXPOSE 3000
CMD ["node", "server.js"]
