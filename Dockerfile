# ============================================
# Dockerfile — Frontend Biro Jasa (React + Vite)
# Build:  docker build --build-arg VITE_API_BASE_URL=... -t bj-ui:production .
# ============================================

# --- STAGE 1: Build ---
FROM node:22-slim AS build
WORKDIR /app

# Build args (WAJIB diisi saat docker build via --build-arg, tanpa default:
# build harus gagal daripada diam-diam menembak localhost di production)
ARG VITE_API_BASE_URL
ARG VITE_GOOGLE_MAPS_KEY
ARG VITE_WHATSAPP_NUMBER
ARG VITE_MAPS_ORIGIN
# Pilih template nginx: nginx.conf.template (HTTP, staging & prod) atau nginx.ssl.conf.template (prod HTTPS).
# Template dirender entrypoint nginx (envsubst) saat container start dari env BACKEND_HOST/BACKEND_PORT.
ARG NGINX_CONF=nginx.conf.template

# Vite membaca env vars berawalan VITE_ saat build
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL \
    VITE_GOOGLE_MAPS_KEY=$VITE_GOOGLE_MAPS_KEY \
    VITE_WHATSAPP_NUMBER=$VITE_WHATSAPP_NUMBER \
    VITE_MAPS_ORIGIN=$VITE_MAPS_ORIGIN

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN test -n "$VITE_API_BASE_URL" && test -n "$VITE_WHATSAPP_NUMBER" || (echo "ERROR: --build-arg VITE_API_BASE_URL dan VITE_WHATSAPP_NUMBER wajib diisi untuk build production" && exit 1)
RUN npm run build

# --- STAGE 2: Serve via nginx ---
FROM nginx:alpine
# ARG harus dideklarasikan ulang di stage ini (tidak otomatis diwarisi antar-stage)
ARG NGINX_CONF=nginx.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
COPY ${NGINX_CONF} /etc/nginx/templates/default.conf.template

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
