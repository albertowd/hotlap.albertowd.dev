FROM nginx:alpine

RUN apk add --update openssl

RUN openssl req -x509 -nodes -days 365 -subj "/C=BR/ST=RS/O=AlbertoWD/CN=hotlap.albertowd.dev.localhost" -addext "subjectAltName=DNS:localhost" -newkey rsa:4096 -keyout /etc/ssl/private/nginx-localhost.key -out /etc/ssl/certs/nginx-localhost.crt
