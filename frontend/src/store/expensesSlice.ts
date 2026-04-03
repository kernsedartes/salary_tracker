import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { Expense, Category } from '../types'
import { fetchExpensesApi, addExpenseApi, updateExpenseApi, deleteExpenseApi } from '../api/expenses'

interface NewExpense {
  amount: number
  description: string
  date: string
  category: Category
}

interface ExpensesState {
  items: Expense[]
  status: 'idle' | 'loading' | 'error'
}

const initialState: ExpensesState = {
  items: [],
  status: 'idle',
}

// createAsyncThunk — создаёт action creator для асинхронных операций.
// Redux автоматически генерирует три события: pending / fulfilled / rejected.

export const fetchExpenses = createAsyncThunk(
  'expenses/fetch',
  () => fetchExpensesApi()
)

export const addExpense = createAsyncThunk(
  'expenses/add',
  (expense: NewExpense) => addExpenseApi(expense)
)

export const updateExpense = createAsyncThunk(
  'expenses/update',
  (expense: Expense) => updateExpenseApi(expense)
)

export const deleteExpense = createAsyncThunk(
  'expenses/delete',
  (id: number) => deleteExpenseApi(id).then(() => id)
)

const expensesSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {},

  // extraReducers обрабатывает события от createAsyncThunk
  extraReducers: (builder) => {
    builder
      // Загрузка списка
      .addCase(fetchExpenses.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchExpenses.fulfilled, (state, action) => {
        state.status = 'idle'
        state.items = action.payload
      })
      .addCase(fetchExpenses.rejected, (state) => {
        state.status = 'error'
      })

      // Добавление
      .addCase(addExpense.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
      })

      // Обновление
      .addCase(updateExpense.fulfilled, (state, action) => {
        const idx = state.items.findIndex(e => e.id === action.payload.id)
        if (idx !== -1) state.items[idx] = action.payload
      })

      // Удаление
      .addCase(deleteExpense.fulfilled, (state, action) => {
        state.items = state.items.filter(e => e.id !== action.payload)
      })
  },
})

export default expensesSlice.reducer
