#!/usr/bin/env sh
# Build the React frontend into Django's static directory, then collect static files for production.
set -e
(cd frontend && npm install && npm run build:django)
python manage.py collectstatic --noinput
