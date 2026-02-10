FROM python:3.11-slim

WORKDIR /app

# Установить системные зависимости
RUN apt-get update && apt-get install -y \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

# Копировать requirements
COPY requirements.txt .

# Установить Python зависимости
RUN pip install --no-cache-dir -r requirements.txt

# Копировать проект
COPY . .

# Создать папки для логов
RUN mkdir -p /app/logs

# Выполнить миграции и запустить сервер
CMD python manage.py migrate && python manage.py runserver 0.0.0.0:8000
