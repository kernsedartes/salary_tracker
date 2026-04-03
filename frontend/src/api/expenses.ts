import type { Expense } from '../types'

const API_URL = 'http://localhost:3001/api/expenses'

export async function fetchExpensesApi(): Promise<Expense[]> {
  const res = await fetch(API_URL)
  if (!res.ok) throw new Error('Не удалось загрузить расходы')
  return res.json()
}

export async function addExpenseApi(
  expense: Omit<Expense, 'id'>
): Promise<Expense> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expense),
  })
  if (!res.ok) throw new Error('Не удалось добавить расход')
  return res.json()
}

export async function updateExpenseApi(expense: Expense): Promise<Expense> {
  const res = await fetch(`${API_URL}/${expense.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expense),
  })
  if (!res.ok) throw new Error('Не удалось обновить расход')
  return res.json()
}

export async function deleteExpenseApi(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Не удалось удалить расход')
}
