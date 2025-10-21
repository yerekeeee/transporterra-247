#!/bin/bash

# Ожидание готовности базы данных
echo "Ожидание готовности базы данных..."
while ! pg_isready -h $DB_HOST -p $DB_PORT -U $DB_USER; do
  echo "База данных не готова, ожидание..."
  sleep 2
done

echo "База данных готова!"

# Запуск миграций (если используется Alembic)
# alembic upgrade head

# Запуск приложения
echo "Запуск CyberCore CTF Platform..."
exec uvicorn main:app --host 0.0.0.0 --port 8000