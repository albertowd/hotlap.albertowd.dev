docker-compose down
set EVE_PORT=27016
set MONGO_HOST=mongo
set MONGO_PORT=27017
docker-compose build
docker-compose up -d