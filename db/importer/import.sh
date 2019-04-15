#!/bin/bash
mongoimport --version
mongoimport --collection edition --db vp --drop --file /var/tmp/edition.json --jsonArray --host mongo --type json
mongoimport --collection result --db vp --drop --file /var/tmp/result.json --jsonArray --host mongo --type json