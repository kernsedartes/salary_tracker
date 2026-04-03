import { createSlice } from '@reduxjs/toolkit'

interface UiState {
  showForm: boolean
}

const initialState: UiState = {
  showForm: false,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openForm(state) {
      state.showForm = true
    },
    closeForm(state) {
      state.showForm = false
    },
  },
})

export const { openForm, closeForm } = uiSlice.actions
export default uiSlice.reducer
