import styles from './App.module.scss'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import type { RootState } from './store/store'
import { closeForm } from './store/uiSlice'
import Sidebar from './components/Sidebar/Sidebar'
import BottomNav from './components/BottomNav/BottomNav'
import ExpenseForm from './components/ExpenseForm/ExpenseForm'
import Overview from './pages/Overview'
import Expenses from './pages/Expenses'
import Statistics from './pages/Statistics'
import Settings from './pages/Settings'

function App() {
  const showForm = useSelector((state: RootState) => state.ui.showForm)
  const editingExpense = useSelector((state: RootState) => state.ui.editingExpense)
  const theme = useSelector((state: RootState) => state.settings.theme)
  const dispatch = useDispatch()

  // Применяем тему к корневому <html> элементу.
  // useEffect запускается каждый раз, когда меняется theme.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <BrowserRouter>
      <div className={styles.app}>
        <div className={styles.container}>
          <Sidebar />
          <div className={styles.main_container}>
            <Routes>
              <Route path="/" element={<Overview />} />
              <Route path="/expenses" element={<Expenses />} />
              <Route path="/statistics" element={<Statistics />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </div>

        {showForm && (
          <ExpenseForm
            onClose={() => dispatch(closeForm())}
            expense={editingExpense ?? undefined}
          />
        )}

        <BottomNav />
      </div>
    </BrowserRouter>
  )
}

export default App
