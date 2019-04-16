#!/bin/sh
mongoimport --collection edition --db vp --drop --file /var/tmp/edition.json --jsonArray --host ${MONGO_HOST:-localhost} --port ${MONGO_PORT:-27017} --type json
mongoimport --collection result --db vp --drop --file /var/tmp/result.json --jsonArray --host ${MONGO_HOST:-localhost} --port ${MONGO_PORT:-27017} --type json