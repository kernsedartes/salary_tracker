import styles from "./Sidebar.module.scss"
import { NavLink } from "react-router-dom"

function Sidebar() {
  // NavLink — как обычный Link, но умеет добавлять класс когда ссылка активна
  // isActive — true когда текущий URL совпадает с to
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `${styles.navItem} ${isActive ? styles.navItemActive : ''}`

  return (
    <aside className={styles.sidebar}>
      <h3 className={styles.title}>Расходы</h3>

      <nav className={styles.nav}>
        {/* end — означает: считать активным только точное совпадение с "/" */}
        <NavLink to="/" className={linkClass} end>Обзор</NavLink>
        <NavLink to="/expenses" className={linkClass}>Расходы</NavLink>
        <NavLink to="/statistics" className={linkClass}>Статистика</NavLink>
      </nav>

      <div className={styles.bottom}>
        <NavLink to="/settings" className={linkClass}>Настройки</NavLink>
      </div>
    </aside>
  )
}

export default Sidebar
