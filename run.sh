#!/bin/bash

echo "🚀 Запуск CyberCore CTF Platform"
echo "================================="

# Проверка наличия Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker не установлен. Пожалуйста, установите Docker и попробуйте снова."
    exit 1
fi

# Проверка наличия Docker Compose
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose не установлен. Пожалуйста, установите Docker Compose и попробуйте снова."
    exit 1
fi

echo "✅ Docker и Docker Compose найдены"

# Остановка существующих контейнеров
echo "🛑 Остановка существующих контейнеров..."
docker-compose down

# Сборка и запуск
echo "🔨 Сборка и запуск контейнеров..."
docker-compose up --build -d

# Ожидание готовности сервисов
echo "⏳ Ожидание готовности сервисов..."
sleep 10

# Проверка статуса
echo "📊 Статус сервисов:"
docker-compose ps

echo ""
echo "🎉 CyberCore CTF Platform запущена!"
echo "🌐 Откройте http://localhost в браузере"
echo ""
echo "📋 Полезные команды:"
echo "  docker-compose logs -f    # Просмотр логов"
echo "  docker-compose down       # Остановка сервисов"
echo "  docker-compose restart    # Перезапуск сервисов"
echo ""
echo "🔐 Администратор:"
echo "  Username: admin"
echo "  Password: admin123"