# Optional learning exercise: serve static app via Nginx.
FROM nginx:alpine
COPY index.html palette.html green-v04-features.html v04-green.html classic.html /usr/share/nginx/html/
COPY archive/ /usr/share/nginx/html/archive/
COPY assets/ /usr/share/nginx/html/assets/
COPY src/ /usr/share/nginx/html/src/
EXPOSE 80
