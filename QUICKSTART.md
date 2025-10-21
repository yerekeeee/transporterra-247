# 🚀 Быстрый старт CyberCore CTF Platform

## Автоматический запуск

```bash
# Клонируйте репозиторий
git clone <repository-url>
cd cybercore-ctf

# Запустите платформу одной командой
./run.sh
```

## Ручной запуск

### 1. Запуск с Docker Compose

```bash
# Сборка и запуск всех сервисов
docker-compose up --build

# В фоновом режиме
docker-compose up --build -d
```

### 2. Просмотр логов

```bash
# Все сервисы
docker-compose logs -f

# Только backend
docker-compose logs -f backend

# Только frontend
docker-compose logs -f frontend
```

### 3. Остановка

```bash
# Остановка сервисов
docker-compose down

# Остановка с удалением данных
docker-compose down -v
```

## 🌐 Доступ к приложению

- **Веб-интерфейс**: http://localhost
- **API документация**: http://localhost:8000/docs
- **База данных**: localhost:5432

## 🔧 Устранение проблем

### Порт уже используется

```bash
# Найдите процесс, использующий порт 80
sudo lsof -i :80

# Остановите процесс
sudo kill -9 <PID>
```

### Проблемы с Docker

```bash
# Очистка Docker
docker system prune -a

# Пересборка без кэша
docker-compose build --no-cache
```

### Проблемы с базой данных

```bash
# Пересоздание базы данных
docker-compose down -v
docker-compose up --build
```

## 📱 Тестирование

1. Откройте http://localhost
2. Зарегистрируйтесь или войдите
3. Перейдите в раздел "Задачи"
4. Выберите задачу и попробуйте решить
5. Проверьте таблицу лидеров

## 🎯 Первые шаги

1. **Регистрация**: Создайте аккаунт
2. **Изучение задач**: Просмотрите доступные категории
3. **Решение**: Начните с легких задач
4. **Прогресс**: Отслеживайте свой рейтинг

## 🔐 Тестовые аккаунты

- **Username**: admin
- **Password**: admin123

## 📊 Мониторинг

```bash
# Статус контейнеров
docker-compose ps

# Использование ресурсов
docker stats

# Логи в реальном времени
docker-compose logs -f --tail=100
```

## 🛠 Разработка

### Backend (FastAPI)

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend (React)

```bash
cd frontend
npm install
npm start
```

## 📞 Поддержка

Если возникли проблемы:

1. Проверьте логи: `docker-compose logs`
2. Убедитесь, что все порты свободны
3. Проверьте доступность Docker
4. Создайте Issue в репозитории

---

**Удачного обучения кибербезопасности! 🔐✨**