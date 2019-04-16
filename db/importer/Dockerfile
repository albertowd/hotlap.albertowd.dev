FROM mongo
COPY * /var/tmp/
RUN ["chmod", "+x", "/var/tmp/import.sh"]
CMD ["/var/tmp/import.sh"]