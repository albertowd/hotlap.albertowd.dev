FROM httpd:alpine

EXPOSE 80

COPY www/ /usr/local/apache2/htdocs/