FROM nginx:alpine

EXPOSE 8081 27016

COPY conf.d/default.conf /etc/nginx/conf.d/default.conf

COPY www/ /usr/share/nginx/html/
