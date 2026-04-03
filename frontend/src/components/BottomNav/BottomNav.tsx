import styles from './BottomNav.module.scss'
import { NavLink } from 'react-router-dom'

// Простые inline SVG иконки — не нужна отдельная библиотека
const icons = {
  home: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    </svg>
  ),
  list: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 9h10M7 12h10M7 15h6" />
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M5 20v-7h3v7H5zm5.5 0V4h3v16h-3zm5.5 0v-4h3v4h-3z" />
    </svg>
  ),
  settings: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  ),
}

const NAV_ITEMS = [
  { to: '/',           icon: icons.home,     label: 'Обзор',      end: true },
  { to: '/expenses',   icon: icons.list,     label: 'Расходы',    end: false },
  { to: '/statistics', icon: icons.chart,    label: 'Статистика', end: false },
  { to: '/settings',   icon: icons.settings, label: 'Настройки',  end: false },
]

function BottomNav() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `${styles.item} ${isActive ? styles.itemActive : ''}`

  return (
    <nav className={styles.nav}>
      {NAV_ITEMS.map(({ to, icon, label, end }) => (
        <NavLink key={to} to={to} className={linkClass} end={end}>
          <span className={styles.icon}>{icon}</span>
          <span className={styles.label}>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export default BottomNav
