import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Expense } from '../types'

interface UiState {
  showForm: boolean
  editingExpense: Expense | null
}

const initialState: UiState = {
  showForm: false,
  editingExpense: null,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openForm(state) {
      state.showForm = true
      state.editingExpense = null
    },
    openEditForm(state, action: PayloadAction<Expense>) {
      state.showForm = true
      state.editingExpense = action.payload
    },
    closeForm(state) {
      state.showForm = false
      state.editingExpense = null
    },
  },
})

export const { openForm, openEditForm, closeForm } = uiSlice.actions
export default uiSlice.reducer
