import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import pool from './db'
import expensesRouter from './routes/expenses'

const app = express()
const PORT = process.env.PORT ?? 3001

// Middleware — функции, которые обрабатывают каждый запрос перед роутами
app.use(cors({ origin: 'http://localhost:5173' }))  // разрешаем запросы с фронтенда
app.use(express.json())                              // парсим тело запроса как JSON

// Подключаем роуты — все пути /api/expenses/* обрабатывает expensesRouter
app.use('/api/expenses', expensesRouter)

// При старте создаём таблицу если её ещё нет
async function init() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS expenses (
      id          SERIAL PRIMARY KEY,
      amount      DECIMAL(10, 2) NOT NULL,
      category    VARCHAR(50)    NOT NULL,
      description TEXT           NOT NULL,
      date        DATE           NOT NULL,
      created_at  TIMESTAMP      DEFAULT NOW()
    )
  `)
  console.log('База данных готова')

  app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`)
  })
}

init().catch(err => {
  console.error('Ошибка подключения к БД:', err.message)
  process.exit(1)
})
