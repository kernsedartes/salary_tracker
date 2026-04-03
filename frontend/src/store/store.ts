import { configureStore } from '@reduxjs/toolkit'
import expensesReducer from './expensesSlice'
import uiReducer from './uiSlice'
import settingsReducer from './settingsSlice'
import type { SettingsState } from './settingsSlice'

// ─── Загрузка из localStorage ─────────────────────────────────────────────────
// Читаем сохранённые настройки один раз при старте приложения.
// try/catch на случай если данные в localStorage повреждены.
function loadSettings(): SettingsState | undefined {
  try {
    const raw = localStorage.getItem('settings')
    return raw ? (JSON.parse(raw) as SettingsState) : undefined
  } catch {
    return undefined
  }
}

// ─── Сохранение в localStorage ────────────────────────────────────────────────
// Вызывается после каждого изменения store.
// Сохраняем только settings — expenses хранятся в БД, ui не нужен.
function saveSettings(settings: SettingsState) {
  localStorage.setItem('settings', JSON.stringify(settings))
}

// ─── Store ────────────────────────────────────────────────────────────────────
// preloadedState — начальное состояние store, загруженное из localStorage.
// Если настроек нет, settingsReducer использует свой initialState.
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

// store.subscribe — вызывает коллбэк при каждом изменении store.
// Сохраняем только когда settings действительно изменились.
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
