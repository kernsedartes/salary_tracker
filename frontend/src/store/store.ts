import { configureStore } from '@reduxjs/toolkit'
import expensesReducer from './expensesSlice'
import uiReducer from './uiSlice'
import settingsReducer from './settingsSlice'
import type { SettingsState } from './settingsSlice'

function loadSettings(): SettingsState | undefined {
  try {
    const raw = localStorage.getItem('settings')
    return raw ? (JSON.parse(raw) as SettingsState) : undefined
  } catch {
    return undefined
  }
}

function saveSettings(settings: SettingsState) {
  localStorage.setItem('settings', JSON.stringify(settings))
}

export const store = configureStore({
  reducer: {
    expenses: expensesReducer,
    ui: uiReducer,
    settings: settingsReducer,
  },
  preloadedState: {
    settings: loadSettings(),
  },
})

let prevSettings = store.getState().settings
store.subscribe(() => {
  const nextSettings = store.getState().settings
  if (nextSettings !== prevSettings) {
    prevSettings = nextSettings
    saveSettings(nextSettings)
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
