FROM mcr.microsoft/playwright:stable
WORKDIR /app
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN npm ci || (echo "No lockfile; falling back" && npm i)
COPY . .
ENV CI=1
RUN npx playwright install --with-deps
CMD ["npx","playwright","test"]
