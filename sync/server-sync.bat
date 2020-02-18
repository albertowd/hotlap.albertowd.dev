CALL cwRsync_5.5.0_x86_Free/cwrsync.cmd
rsync -rzv ../www/* albertowd@albertowd.com.br:/var/www/albertowd.com.br/hotlap/
rsync -rzv ../timing-service/Dockerfile.prod albertowd@albertowd.com.br:/home/albertowd/apps/timing-service/Dockerfile
rsync -rzv ../timing-service/docker-compose.prod.yml albertowd@albertowd.com.br:/home/albertowd/apps/timing-service/docker-compose.yml
rsync -rzv ../timing-service/target/timing-service-*.jar albertowd@albertowd.com.br:/home/albertowd/apps/timing-service/