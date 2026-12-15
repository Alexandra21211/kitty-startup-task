FROM python:3.12-slim

RUN apt-get update && apt-get install -y --no-install-recommends nginx \
    && rm -rf /var/lib/apt/lists/* \
    && rm -f /etc/nginx/sites-enabled/default

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt gunicorn

COPY backend.py .
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 3000

CMD umask 000 && rm -f /tmp/backend.sock && nginx && exec gunicorn --bind unix:/tmp/backend.sock --umask 0 backend:app