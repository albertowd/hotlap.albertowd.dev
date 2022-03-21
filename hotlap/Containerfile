FROM nginx:alpine

RUN apk add -U openssl --no-cache

RUN mkdir -p /etc/ssl/private && \
    openssl req -x509 \
    -nodes -days 365 \
    -subj "/C=BR/ST=RS/O=AlbertoWD/CN=hotlap.albertowd.dev.localhost" \
    -addext "subjectAltName=DNS:localhost" \
    -newkey rsa:4096 \
    -keyout /etc/ssl/private/nginx-localhost.key \
    -out /etc/ssl/certs/nginx-localhost.crt

COPY ./etc/nginx/sites-available/hotlap.albertowd.dev.dev.conf /etc/nginx/conf.d/default.conf
COPY ./var/www/hotlap.albertowd.dev/ /var/www/hotlap.albertowd.dev/
