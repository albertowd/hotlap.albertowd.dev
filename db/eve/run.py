# -*- coding: utf-8 -*-
import os
from eve import Eve

SETTINGS = {
    'DOMAIN': {
        'edition': {
            'schema': {
                'bugs': {
                    'type': 'boolean',
                },
                'clouds': {
                    'type': 'boolean',
                },
                'date': {
                    'type': 'string',
                },
                'edition': {
                    'type': 'integer',
                },
                'light': {
                    'type': 'boolean',
                },
                'rain': {
                    'type': 'boolean',
                },
                'snow': {
                    'type': 'boolean',
                },
                'temp-max': {
                    'type': 'integer',
                },
                'temp-min': {
                    'type': 'integer',
                },
                'track': {
                    'type': 'string',
                },
            }
        },
        'result': {
            'schema': {
                'brand': {
                    'type': 'string',
                },
                'car': {
                    'type': 'string',
                },
                'edition': {
                    'type': 'integer',
                },
                'name': {
                    'type': 'string',
                },
                'time': {
                    'type': 'string',
                },
                'video': {
                    'type': 'string',
                },
                'year': {
                    'type': 'integer',
                },
            }
        }
    },
    'MONGO_DBNAME': 'vp',
    'MONGO_HOST': 'mongo',
    'MONGO_PORT': 27017,
    'PAGINATION': False,
    'PUBLIC_METHODS': ['GET'],
    'QUERY_MAX_RESULTS': 500,
    'SORTING': False,
    'X_DOMAINS': '*',
}

# Heroku support: bind to PORT if defined, otherwise default to 5000.
if 'PORT' in os.environ:
    port = int(os.environ.get('PORT'))
    # use '0.0.0.0' to ensure your REST API is reachable from all your
    # network (and not only your computer).
    host = '0.0.0.0'
else:
    port = 5000
    host = '127.0.0.1'

app = Eve(settings=SETTINGS)
if __name__ == '__main__':
    app.run(host=host, port=port)
