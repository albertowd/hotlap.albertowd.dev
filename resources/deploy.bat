#scp ../hotlap/etc/nginx/sites-available/hotlap.albertowd.dev.conf root@albertowd.dev:/etc/nginx/sites-available/hotlap.albertowd.dev.conf
scp -r ../hotlap/var/www/hotlap.albertowd.dev/* albertowd@albertowd.dev:/var/www/hotlap.albertowd.dev/
#ssh ../albertowd@albertowd.dev "chown -R albertowd:albertowd /var/www/hotlap.albertowd.dev"
