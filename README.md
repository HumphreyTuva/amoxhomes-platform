# AMOXHomes

The repository is organized into two application folders:

- `frontend/` contains the React, Vite and Tailwind source. Production builds are served by Django.
- `backend/` contains the Django project (`amox/`), app (`core/`), management script, requirements, local media/database and backend tools.

The root contains the shared `build.sh` script and this guide.

## Local setup

From the repository root, create a Python environment and install backend dependencies:

```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r backend/requirements.txt
python backend/manage.py migrate
python backend/manage.py createsuperuser
```

Optionally load sample data, then start Django:

```powershell
python backend/manage.py seed_demo
python backend/manage.py runserver
```

Build the React frontend into Django's static files:

```powershell
cd frontend
npm ci
npm run build
cd ..
python backend/manage.py runserver
```

For frontend hot reload, run Django in one terminal and Vite in another. From `frontend/`, point its API proxy at local Django before starting Vite:

```powershell
$env:API_PROXY_TARGET = 'http://127.0.0.1:8000'
npm run dev
```

Admin is at `/admin/`, staff console at `/console/`, and the mobile API at `/api/`.

## Build and deployment

- `cd frontend && npm run build` creates `backend/core/static/app/` for Django.
- `./build.sh` installs frontend dependencies, builds React, and runs Django `collectstatic`.

For a Django host, install `backend/requirements.txt`, configure `SECRET_KEY`, `ALLOWED_HOSTS`, `CSRF_TRUSTED_ORIGINS` and `DATABASE_URL`, and start Gunicorn with the backend directory on its import path, for example:

```sh
gunicorn --chdir backend amox.wsgi
```

The host must build the frontend before serving Django. Keep uploaded `backend/media/` files on persistent storage or an object store.

When upgrading an existing deployment, Git will not move its ignored SQLite database or uploaded media. Before restarting the new layout, either move the old `db.sqlite3` and `media/` into `backend/`, or point `DATABASE_URL` at the existing database and set `MEDIA_ROOT` to the existing media directory.

## Backend Tailwind CSS

The Django staff console uses `backend/core/static/core/site.css`. Rebuild it after changing console templates:

```sh
cd backend
npx tailwindcss -c tailwind.config.js -i core/static/src/input.css -o core/static/core/site.css --minify
```

## Image preparation

Place source service images in `backend/media/service-images/`, then run:

```sh
python backend/tools/optimize_service_images.py
```

The script writes optimized WebP files under `backend/core/static/core/services/`.
