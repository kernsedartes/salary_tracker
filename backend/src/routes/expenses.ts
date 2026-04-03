import { Router } from 'express'
import type { Request, Response } from 'express'
import pool from '../db'

const router = Router()

// GET /api/expenses — получить все расходы (от новых к старым)
router.get('/', async (_req: Request, res: Response) => {
  const result = await pool.query(
    'SELECT * FROM expenses ORDER BY created_at DESC'
  )
  res.json(result.rows.map(row => ({ ...row, amount: parseFloat(row.amount) })))
})

// POST /api/expenses — создать новый расход
router.post('/', async (req: Request, res: Response) => {
  const { amount, category, description, date } = req.body

  const result = await pool.query(
    `INSERT INTO expenses (amount, category, description, date)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [amount, category, description, date]
  )

  // RETURNING * возвращает строку, которую только что записали,
  // с присвоенным id — именно его нужен фронтенду
  const row = result.rows[0]
  res.status(201).json({ ...row, amount: parseFloat(row.amount) })
})

// PUT /api/expenses/:id — обновить расход по id
router.put('/:id', async (req: Request, res: Response) => {
  const { id } = req.params
  const { amount, category, description, date } = req.body

  const result = await pool.query(
    `UPDATE expenses SET amount=$1, category=$2, description=$3, date=$4 WHERE id=$5 RETURNING *`,
    [amount, category, description, date, id]
  )

  const row = result.rows[0]
  res.json({ ...row, amount: parseFloat(row.amount) })
})

// DELETE /api/expenses/:id — удалить расход по id
router.delete('/:id', async (req: Request, res: Response) => {
  const { id } = req.params
  await pool.query('DELETE FROM expenses WHERE id = $1', [id])
  res.status(204).send()
})

export default router
