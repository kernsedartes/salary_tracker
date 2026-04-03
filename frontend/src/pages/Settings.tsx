import styles from './Settings.module.scss'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '../store/store'
import { setCurrency, setTheme } from '../store/settingsSlice'
import type { Currency, Theme } from '../store/settingsSlice'

const CURRENCY_OPTIONS: { value: Currency; symbol: string; label: string }[] = [
  { value: 'EUR', symbol: '€', label: 'Евро' },
  { value: 'USD', symbol: '$', label: 'Доллар' },
  { value: 'RUB', symbol: '₽', label: 'Рубль' },
]

const THEME_OPTIONS: { value: Theme; icon: string; label: string }[] = [
  { value: 'dark',  icon: '🌙', label: 'Тёмная' },
  { value: 'light', icon: '☀️', label: 'Светлая' },
]

function Settings() {
  const currency = useSelector((state: RootState) => state.settings.currency)
  const theme    = useSelector((state: RootState) => state.settings.theme)
  const dispatch = useDispatch()

  return (
    <div className={styles.page}>
      <p className={styles.title}>Настройки</p>

      {/* ── Валюта ── */}
      <div className={styles.section}>
        <p className={styles.sectionTitle}>Валюта</p>
        <p className={styles.sectionDesc}>Символ отображается рядом с суммами по всему приложению</p>
        <div className={styles.options}>
          {CURRENCY_OPTIONS.map(opt => (
            <button
              key={opt.value}
              className={`${styles.option} ${currency === opt.value ? styles.optionActive : ''}`}
              onClick={() => dispatch(setCurrency(opt.value))}
            >
              <span className={styles.optionSymbol}>{opt.symbol}</span>
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Тема ── */}
      <div className={styles.section}>
        <p className={styles.sectionTitle}>Тема</p>
        <p className={styles.sectionDesc}>Выберите светлую или тёмную тему интерфейса</p>
        <div className={styles.options}>
          {THEME_OPTIONS.map(opt => (
            <button
              key={opt.value}
              className={`${styles.option} ${theme === opt.value ? styles.optionActive : ''}`}
              onClick={() => dispatch(setTheme(opt.value))}
            >
              <span className={styles.optionIcon}>{opt.icon}</span>
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Settings
