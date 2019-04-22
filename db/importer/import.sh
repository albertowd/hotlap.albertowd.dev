#!/bin/sh
ping mongo
mongoimport --collection edition --db vp --drop --file /var/tmp/edition.json --jsonArray --host mongo --port 27017 --type json
mongoimport --collection result --db vp --drop --file /var/tmp/result.json --jsonArray --host mongo --port 27017 --type json