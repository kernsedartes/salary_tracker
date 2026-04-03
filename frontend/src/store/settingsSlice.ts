import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export type Currency = 'EUR' | 'USD' | 'RUB'
export type Theme = 'dark' | 'light'

export interface SettingsState {
  currency: Currency
  theme: Theme
}

const initialState: SettingsState = {
  currency: 'EUR',
  theme: 'dark',
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setCurrency(state, action: PayloadAction<Currency>) {
      state.currency = action.payload
    },
    setTheme(state, action: PayloadAction<Theme>) {
      state.theme = action.payload
    },
  },
})

export const { setCurrency, setTheme } = settingsSlice.actions
export default settingsSlice.reducer

// Вспомогательная таблица: код валюты → символ
export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  EUR: '€',
  USD: '$',
  RUB: '₽',
}
