import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import pool from './db'
import expensesRouter from './routes/expenses'

const app = express()
const PORT = process.env.PORT ?? 3001

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.use('/api/expenses', expensesRouter)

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
