FROM nginx:alpine

EXPOSE 8081

COPY www/ /usr/share/nginx/html/
