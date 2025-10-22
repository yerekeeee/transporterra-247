# Multi-stage build для оптимизации размера образа

# Backend stage
FROM python:3.11-slim as backend

WORKDIR /app

# Установка системных зависимостей
RUN apt-get update && apt-get install -y \
    gcc \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

# Копирование requirements и установка Python зависимостей
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Копирование backend кода
COPY backend/ .

# Frontend stage
FROM node:18-alpine as frontend

WORKDIR /app

# Копирование package.json и установка зависимостей
COPY frontend/package*.json ./
RUN npm ci --only=production

# Копирование frontend кода и сборка
COPY frontend/ .
RUN npm run build

# Production stage
FROM python:3.11-slim

WORKDIR /app

# Установка системных зависимостей
RUN apt-get update && apt-get install -y \
    postgresql-client \
    nginx \
    && rm -rf /var/lib/apt/lists/*

# Копирование Python зависимостей из backend stage
COPY --from=backend /usr/local/lib/python3.11/site-packages /usr/local/lib/python3.11/site-packages
COPY --from=backend /usr/local/bin /usr/local/bin

# Копирование backend кода
COPY backend/ .

# Копирование собранного frontend из frontend stage
COPY --from=frontend /app/build /app/static

# Создание директории для базы данных
RUN mkdir -p /app/data

# Копирование nginx конфигурации
COPY nginx.conf /etc/nginx/nginx.conf

# Создание скрипта запуска
COPY start.sh .
RUN chmod +x start.sh

# Создание пользователя для безопасности
RUN useradd -m -u 1000 appuser && chown -R appuser:appuser /app
USER appuser

# Открытие портов
EXPOSE 8000

# Запуск приложения
CMD ["./start.sh"]