CALL cwRsync_5.5.0_x86_Free/cwrsync.cmd

echo "Stoping compose..."
ssh albertowd@albertowd.com.br "cd /home/albertowd/apps/timing-service && docker-compose down"

echo "Uploading Dockerfile..."
rsync -rzv ../timing-service/Dockerfile.prod albertowd@albertowd.com.br:/home/albertowd/apps/timing-service/Dockerfile

echo "Uploading docker-compose..."
rsync -rzv ../timing-service/docker-compose.prod.yml albertowd@albertowd.com.br:/home/albertowd/apps/timing-service/docker-compose.yml

echo "Uploading timing-service.jar..."
rsync -rzv ../timing-service/target/timing-service-*.jar albertowd@albertowd.com.br:/home/albertowd/apps/timing-service/

echo "Building and starting compose..."
ssh albertowd@albertowd.com.br "cd /home/albertowd/apps/timing-service && docker-compose build && docker-compose up -d"

echo "Uploading new web site..."
rsync -rzv ../www/* albertowd@albertowd.com.br:/var/www/albertowd.com.br/hotlap/

echo "Fixing ownerships..."
ssh albertowd@albertowd.com.br "cd /var/www/albertowd.com.br/hotlap/ && chmod -R g=rx *&& chmod -R o=rx *"
