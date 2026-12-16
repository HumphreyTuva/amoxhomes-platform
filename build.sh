#!/usr/bin/env sh
# Build the React frontend into Django's static directory, then collect static files for production.
set -e
(cd frontend && npm ci && npm run build)
python backend/manage.py collectstatic --noinput
