import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../store/store'
import { openForm } from '../store/uiSlice'
import { fetchExpenses, deleteExpense } from '../store/expensesSlice'
import Stats from '../components/Stats/Stats'

function Overview() {
  const { items, status } = useSelector((state: RootState) => state.expenses)
  const dispatch = useDispatch<AppDispatch>()

  // useEffect с пустым массивом зависимостей [] — запускается один раз при монтировании.
  // Здесь загружаем расходы из бэкенда при открытии страницы.
  useEffect(() => {
    dispatch(fetchExpenses())
  }, [dispatch])

  if (status === 'loading' && items.length === 0) {
    return <p style={{ padding: 32, color: '#6a6878' }}>Загрузка...</p>
  }

  if (status === 'error') {
    return <p style={{ padding: 32, color: '#e84a4a' }}>Не удалось подключиться к серверу</p>
  }

  return (
    <Stats
      expenses={items}
      onAdd={() => dispatch(openForm())}
      onDelete={(id) => dispatch(deleteExpense(id))}
    />
  )
}

export default Overview
