# Система мониторинга отключений коммунальных услуг

Полнофункциональное веб-приложение для отслеживания и мониторинга плановых и аварийных отключений коммунальных услуг (электричество, вода, отопление). Включает REST API бекенд и React фронтенд.

## Возможности

- Dashboard - Быстрый обзор активных и предстоящих отключений
- Поиск - Поиск отключений по адресу
- Список отключений - Полный каталог с фильтрацией по типам отключений
- Обращения граждан - Форма для подачи заявок о проблемах с коммунальными услугами
- Статистика - Статистика по типам отключений и их статусам
- Real-time - Актуальная информация об отключениях

## Архитектура

```
┌──────────────────────────────────────────┐
│         React Frontend (3000)            │
│  - Dashboard, Filters, Search, Forms     │
└────────────────┬─────────────────────────┘
                 │ HTTP/REST
┌────────────────▼─────────────────────────┐
│      Django REST API Backend (8000)      │
│  - Outage Management                     │
│  - Address Information                   │
│  - User Requests                         │
└────────────────┬─────────────────────────┘
                 │ ORM
┌────────────────▼─────────────────────────┐
│        SQLite Database (MVP)             │
│     PostgreSQL (Production)              │
└──────────────────────────────────────────┘
```

## Быстрый старт

### Требования

- Python 3.10+
- Node.js 16+ / npm или yarn
- Git

### 1. Клонирование и подготовка

```bash
# Перейти в проект
cd OFF

# Создать виртуальное окружение для бекенда
python -m venv .venv

# Активировать окружение
# Windows:
.venv\Scripts\activate
# Linux/Mac:
source .venv/bin/activate
```

### 2. Установка и запуск Бекенда

```bash
# Перейти в папку бекенда
cd outage_backend

# Установить зависимости
pip install -r requirements.txt

# Создать .env файл (скопировать из .env.example)
copy .env.example .env

# Выполнить миграции
python manage.py migrate

# (Опционально) Создать суперпользователя
python manage.py createsuperuser

# Запустить сервер разработки
python manage.py runserver
```

Бекенд будет доступен по адресу: http://localhost:8000
API документация: http://localhost:8000/api/

### 3. Установка и запуск Фронтенда

```bash
# Из корневой папки проекта, перейти в frontend
cd frontend

# Установить зависимости
npm install

# Запустить сервер разработки
npm start
```

Фронтенд будет доступен по адресу: http://localhost:3000

## API Endpoints

### Отключения

| Метод | Endpoint | Описание |
|-------|----------|---------|
| GET | `/api/report/` | Все отключения (с пагинацией) |
| GET | `/api/report/{id}/` | Получить отключение по ID |
| POST | `/api/report/` | Создать новое отключение |
| PUT | `/api/report/{id}/` | Обновить отключение |
| DELETE | `/api/report/{id}/` | Удалить отключение |
| GET | `/api/report/active/` | Активные отключения (сейчас идут) |
| GET | `/api/report/upcoming/` | Предстоящие отключения |
| GET | `/api/report/by_address/?address=` | По адресу |
| GET | `/api/report/statistics/` | Статистика |
| POST | `/api/report/{id}/add_update/` | Добавить обновление к отключению |

### Обращения граждан

| Метод | Endpoint | Описание |
|-------|----------|---------|
| GET | `/api/addres_info/` | Все обращения |
| POST | `/api/addres_info/` | Создать обращение |
| GET | `/api/addres_info/{id}/` | Получить обращение |
| PUT | `/api/addres_info/{id}/` | Обновить обращение |
| DELETE | `/api/addres_info/{id}/` | Удалить обращение |

### Утилиты

| Метод | Endpoint | Описание |
|-------|----------|---------|
| GET | `/api/search/?address=` | Поиск отключений |
| GET | `/api/widget-data/?address=` | Данные виджета |
| GET | `/admin/` | Админ панель Django |

## Структура проекта

```
OFF/
├── outage_backend/              # Django REST API
│   ├── outage_backend/          # Основные настройки Django
│   │   ├── settings.py          # Конфигурация Django
│   │   ├── urls.py              # URL маршруты
│   │   ├── wsgi.py              # WSGI приложение
│   │   └── asgi.py              # ASGI приложение
│   ├── address_info/            # Приложение для информации об адресах
│   │   ├── models.py            # Модель UserRequest
│   │   ├── views.py             # API ViewSet
│   │   ├── serializers.py       # Сериализаторы
│   │   └── migrations/          # Миграции БД
│   ├── report/                  # Приложение для отключений
│   │   ├── models.py            # Модели: Address, Outage, OutageUpdate
│   │   ├── views.py             # API ViewSets и функции
│   │   ├── serializers.py       # Сериализаторы
│   │   └── migrations/          # Миграции БД
│   ├── outage_parser/           # Приложение для парсера
│   ├── manage.py                # Django CLI
│   ├── requirements.txt         # Python зависимости
│   ├── .env.example             # Пример конфигурации
│   ├── db.sqlite3               # SQLite база данных
│   ├── populate_data.py         # Script для создания тестовых данных
│   └── BACKEND_README.md        # Backend документация
│
├── frontend/                    # React приложение
│   ├── public/
│   │   └── index.html           # HTML шаблон
│   ├── src/
│   │   ├── components/          # React компоненты
│   │   │   ├── Dashboard.jsx    # Главная страница
│   │   │   ├── OutageList.jsx   # Список отключений
│   │   │   ├── SearchOutages.jsx# Поиск
│   │   │   ├── ReportForm.jsx   # Форма обращения
│   │   │   ├── Filters.jsx      # Фильтры
│   │   │   ├── Header.jsx       # Заголовок
│   │   │   └── UserRequestsList.jsx # Список обращений
│   │   ├── api.js               # API клиент
│   │   ├── utils.js             # Утилиты
│   │   ├── App.jsx              # Корневой компонент
│   │   ├── index.js             # Точка входа
│   │   └── index.css            # Глобальные стили
│   ├── package.json             # NPM зависимости
│   └── .env                     # Конфигурация
│
├── docker-compose.yml           # Docker Compose конфигурация
├── .gitignore                   # Git ignore файл
└── README.md                    # Этот файл
```

## Конфигурация

### Переменные окружения (.env)

**Для бекенда** (`outage_backend/.env`):

```env
# Django
SECRET_KEY=change-me-in-production
DEBUG=1
ALLOWED_HOSTS=localhost,127.0.0.1,*

# Database (SQLite для MVP)
USE_SQLITE=1

# Или PostgreSQL (раскомментируйте для использования)
# POSTGRES_DB=outage_db
# POSTGRES_USER=postgres
# POSTGRES_PASSWORD=postgres
# POSTGRES_HOST=localhost
# POSTGRES_PORT=5432

# CORS
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173,http://127.0.0.1:3000
```

**Для фронтенда** (`frontend/.env`):

```env
REACT_APP_API_URL=http://localhost:8000/api
```

## Модели данных

### Address (Адрес)
```
- id: AutoField (первичный ключ)
- address: CharField (max_length=255) - Адрес
- entrance: CharField (подъезд)
- floor: CharField (этаж)
- apartment: CharField (квартира)
- latitude: DecimalField (широта)
- longitude: DecimalField (долгота)
- created_at: DateTimeField (дата создания)
- updated_at: DateTimeField (дата обновления)
```

### Outage (Отключение)
```
- id: AutoField (первичный ключ)
- address: ForeignKey(Address) - Связь с адресом
- outage_type: CharField - Тип: hot_water, cold_water, electricity, heating
- start_date: DateTimeField - Начало отключения
- end_date: DateTimeField - Окончание отключения
- description: TextField - Описание
- status: CharField - Статус: planned, in_progress, completed, cancelled
- severity: IntegerField - Уровень серьезности (1-5)
- affected_users: IntegerField - Количество пользователей
- created_at: DateTimeField - Дата создания
- updated_at: DateTimeField - Дата обновления
```

### OutageUpdate (Обновление отключения)
```
- id: AutoField (первичный ключ)
- outage: ForeignKey(Outage) - Связь с отключением
- message: TextField - Текст обновления
- is_important: BooleanField - Важное обновление
- created_at: DateTimeField - Дата обновления
```

### UserRequest (Обращение граждан)
```
- id: AutoField (первичный ключ)
- address: CharField - Адрес проблемы
- entrance: CharField - Подъезд
- floor: CharField - Этаж
- apartment: CharField - Квартира
- problem_type: CharField - Тип проблемы
- description: TextField - Описание
- status: CharField - Статус (default: 'new')
- created_at: DateTimeField - Дата создания
```

## Основные рабочие процессы

### 1. Создание отключения

```
Администратор → Django Admin → Создает Address → Создает Outage → 
Фронтенд получает данные через API → Показывает пользователю
```

Шаги:
1. Перейти на http://localhost:8000/admin
2. Войти с учетными данными администратора
3. В разделе "Report" создать новый Address
4. Создать новый Outage, связав его с созданным Address
5. Фронтенд автоматически обновит данные

### 2. Поиск отключений

```
Пользователь вводит адрес → API /search/?address=... → 
Бекенд ищет в БД → Возвращает результаты → Фронтенд показывает результаты
```

### 3. Подача обращения

```
Пользователь заполняет форму → POST /api/addres_info/ → 
Бекенд сохраняет в БД → Возвращает подтверждение → 
Фронтенд показывает "Успешно отправлено"
```

## Тестирование API

### Используя curl

```bash
# Получить все отключения
curl http://localhost:8000/api/report/

# Получить активные отключения
curl http://localhost:8000/api/report/active/

# Получить статистику
curl http://localhost:8000/api/report/statistics/

# Поиск по адресу
curl "http://localhost:8000/api/search/?address=Главная"

# Создать обращение
curl -X POST http://localhost:8000/api/addres_info/ \
  -H "Content-Type: application/json" \
  -d '{
    "address": "Ул. Главная, 15",
    "entrance": "1",
    "floor": "2",
    "apartment": "5",
    "problem_type": "no_hot_water",
    "description": "Нет горячей воды"
  }'
```

### Используя Python requests

```python
import requests

base_url = "http://localhost:8000/api"

# Получить все отключения
response = requests.get(f"{base_url}/report/")
print(response.json())

# Получить активные
response = requests.get(f"{base_url}/report/active/")
print(response.json())

# Создать обращение
data = {
    "address": "Ул. Главная, 15",
    "entrance": "1",
    "floor": "2",
    "apartment": "5",
    "problem_type": "no_hot_water",
    "description": "Нет горячей воды"
}
response = requests.post(f"{base_url}/addres_info/", json=data)
print(response.json())
```

## Безопасность

### Текущие меры (MVP)

- CORS настроен только для локальных портов
- Валидация данных на сервере
- HTTPS не требуется для разработки
- Аутентификация через Django админку

### Для Production

- Изменить SECRET_KEY
- Включить HTTPS
- Добавить JWT аутентификацию
- Настроить более строгие CORS
- Использовать переменные окружения для всех секретов
- Включить логирование и мониторинг

## Troubleshooting

### Проблема: "No module named 'report'"

**Решение:**
```bash
cd outage_backend
python manage.py migrate
```

Убедитесь что вы находитесь в правильной папке и что PYTHONPATH настроен правильно.

### Проблема: "CORS Error" в консоли браузера

**Решение:**
1. Проверьте что бекенд запущен на http://localhost:8000
2. Проверьте `CORS_ALLOWED_ORIGINS` в `outage_backend/settings.py`
3. Убедитесь что в списке есть `http://localhost:3000`

```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
```

### Проблема: Port 8000 already in use

**Решение:**
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :8000
kill -9 <PID>
```

### Проблема: Frontend не подключается к API

**Шаги отладки:**
1. Откройте DevTools браузера (F12)
2. Перейти на вкладку Network
3. Посмотрите на запросы к API
4. Проверьте статус код (200 = успех, 404 = не найдено, 500 = ошибка сервера)
5. Посмотрите консоль на наличие ошибок CORS

### Проблема: БД не инициализирована

**Решение:**
```bash
cd outage_backend
python manage.py migrate
python manage.py createsuperuser
```

### Проблема: Нет данных в API

**Решение:**
Создайте данные через админку:
1. http://localhost:8000/admin
2. Перейдите в "Report" → "Addresses"
3. Создайте новый адрес
4. Перейдите в "Outages"
5. Создайте новое отключение

Или используйте скрипт:
```bash
python populate_data.py
```

## Дополнительные ресурсы

- [Django документация](https://docs.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [React документация](https://react.dev/)
- [REST API Best Practices](https://restfulapi.net/)

## Следующие шаги для развития

- Добавить аутентификацию и авторизацию
- Добавить реал-тайм обновления (WebSocket)
- Добавить отправку уведомлений по email/SMS
- Парсинг данных с официальных сайтов
- Мобильное приложение (React Native)
- Интеграция с системами управления города
- Аналитика и отчеты

## Лицензия

MIT License - использование в учебных и коммерческих целях

## Разработка

Разработано для системы мониторинга коммунальных услуг

## Поддержка и обратная связь

Если у вас есть вопросы или предложения:
1. Проверьте раздел Troubleshooting выше
2. Откройте Issue на GitHub
3. Свяжитесь с командой разработки

Последнее обновление: 2026-02-10
Версия: 1.0.0 (MVP)
Статус: Готово к использованию
