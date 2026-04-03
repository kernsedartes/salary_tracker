# Salary Tracker

Приложение для учёта личных расходов. React-фронтенд + Node/Express-бэкенд + PostgreSQL.

## Стек

| Слой | Технологии |
|------|------------|
| Frontend | React 19, Redux Toolkit, React Router v7, SCSS Modules |
| Backend | Node.js, Express 5, TypeScript |
| База данных | PostgreSQL |
| Сборка | Vite 8, tsx |

## Структура проекта

```
salary_tracker/
├── package.json        # Корневые скрипты (установка, запуск)
├── frontend/           # React SPA
│   └── src/
│       ├── api/            # fetch-обёртка для бэкенда
│       ├── Cards/          # Компонент Card
│       ├── components/     # UI-компоненты (Stats, ExpenseList, Sidebar, BottomNav, ExpenseForm)
│       ├── hooks/          # Кастомные хуки
│       ├── pages/          # Страницы (Overview, Expenses, Statistics, Settings)
│       ├── store/          # Redux-слайсы (expenses, settings, ui)
│       └── types/          # TypeScript-типы
└── backend/            # Express API
    └── src/
        ├── index.ts        # Запуск сервера, создание таблицы
        ├── db.ts           # Подключение к PostgreSQL
        └── routes/
            └── expenses.ts # Эндпоинты CRUD
```

## Запуск

### 1. База данных

Установи и запусти PostgreSQL, затем создай базу:

```bash
psql -U postgres -c "CREATE DATABASE salary_tracker;"
```

### 2. Переменные окружения

Создай файл `backend/.env`:

```env
PORT=3001
DATABASE_URL=postgresql://postgres:ТВОЙ_ПАРОЛЬ@localhost:5432/salary_tracker
```

### 3. Установка зависимостей

Из корня проекта:

```bash
npm run install:all
```

Или по отдельности:

```bash
cd frontend && npm install
cd backend && npm install
```

### 4. Запуск серверов

Открой **два терминала** и запусти в каждом:

```bash
# Терминал 1
npm run dev:backend    # http://localhost:3001

# Терминал 2
npm run dev:frontend   # http://localhost:5173
```

## API

| Метод | Путь | Описание |
|-------|------|----------|
| `GET` | `/api/expenses` | Получить все расходы |
| `POST` | `/api/expenses` | Создать расход |
| `DELETE` | `/api/expenses/:id` | Удалить расход |

### Тело POST-запроса

```json
{
  "amount": 150.00,
  "category": "food",
  "description": "Продукты",
  "date": "2026-04-03"
}
```

## Категории

`food` · `transport` · `entertainment` · `health` · `shopping` · `other`

## Возможности

- Добавление и удаление расходов
- Статистика по категориям с прогресс-барами
- Выбор валюты: EUR / USD / RUB
- Тёмная и светлая тема
- Адаптивный интерфейс (sidebar на десктопе, нижняя навигация на мобильном)
