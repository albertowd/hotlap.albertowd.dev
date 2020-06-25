scp etc/nginx/sites-available/hotlap.albertowd.dev.conf root@albertowd.dev:/etc/nginx/sites-available/hotlap.albertowd.dev.conf
#scp -r var/www/hotlap.albertowd.dev/ albertowd@albertowd.dev:/var/www/hotlap.albertowd.dev/
#ssh albertowd@albertowd.dev "chown -R albertowd:albertowd /var/www/hotlap.albertowd.dev"

docker-compose build
docker save -o service.tar service.hotlap.albertowd.dev
scp service.tar albertowd@albertowd.dev:/apps/hotlap/service.tar
scp apps/hotlap/docker-compose.yml albertowd@albertowd.dev:/apps/hotlap/docker-compose.yml
ssh albertowd@albertowd.com.br "cd /apps/hotlap && docker load -i service.tar && docker-compose up -d"
