rsync -rzv ../www/* albertowd@albertowd.com.br:/var/www/albertowd.com.br/hotlap/
rsync ../service/target/timing-service-*.jar albertowd@albertowd.com.br:/home/albertowd/apps/
rsync ../service/docker-compose.yml albertowd@albertowd.com.br:/home/albertowd/containers/mongo