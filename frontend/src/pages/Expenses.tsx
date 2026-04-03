import styles from './Expenses.module.scss'
import { useState, useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../store/store'
import { deleteExpense } from '../store/expensesSlice'
import { openForm, openEditForm } from '../store/uiSlice'
import { CURRENCY_SYMBOLS } from '../store/settingsSlice'
import { CATEGORIES } from '../constants'
import type { Category } from '../types'
import ExpenseItem from '../components/ExpenseList/ExpenseItem'

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })

// Из "2026-04" делаем "Апрель 2026"
const formatMonthLabel = (key: string) => {
  const [year, month] = key.split('-')
  const date = new Date(Number(year), Number(month) - 1)
  const label = date.toLocaleString('ru-RU', { month: 'long', year: 'numeric' })
  // Делаем первую букву заглавной
  return label.charAt(0).toUpperCase() + label.slice(1)
}

function Expenses() {
  const expenses = useSelector((state: RootState) => state.expenses.items)
  const currency  = useSelector((state: RootState) => state.settings.currency)
  const dispatch  = useDispatch<AppDispatch>()
  const symbol    = CURRENCY_SYMBOLS[currency]

  const [search, setSearch]           = useState('')
  const [activeFilter, setActiveFilter] = useState<Category | 'all'>('all')

  // useMemo — пересчитываем только когда меняются expenses, search или activeFilter.
  // Без него фильтрация запускалась бы при каждом ре-рендере.
  const filtered = useMemo(() => {
    return expenses.filter(e => {
      const matchesCategory = activeFilter === 'all' || e.category === activeFilter
      const matchesSearch   = e.description.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [expenses, search, activeFilter])

  // Группируем по ключу "YYYY-MM", сортируем новые сверху
  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>()
    for (const e of filtered) {
      const key = e.date.slice(0, 7) // "2026-04"
      if (!map.has(key)) map.set(key, [])
      map.get(key)!.push(e)
    }
    // Сортируем ключи от новых к старым
    return Array.from(map.entries()).sort((a, b) => b[0].localeCompare(a[0]))
  }, [filtered])

  return (
    <div className={styles.page}>

      {/* Шапка */}
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <p className={styles.title}>Расходы</p>
          <span className={styles.count}>{filtered.length}</span>
        </div>
        <button className={styles.addBtn} onClick={() => dispatch(openForm())}>
          + Добавить
        </button>
      </div>

      {/* Поиск */}
      <div className={styles.searchWrap}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          className={styles.search}
          type="text"
          placeholder="Поиск по описанию..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Фильтры по категории */}
      <div className={styles.filters}>
        <button
          className={`${styles.pill} ${activeFilter === 'all' ? styles.pillActive : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          Все
        </button>
        {CATEGORIES.filter(cat => expenses.some(e => e.category === cat.id)).map(cat => (
          <button
            key={cat.id}
            className={`${styles.pill} ${activeFilter === cat.id ? styles.pillActive : ''}`}
            onClick={() => setActiveFilter(cat.id as Category)}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      {/* Список сгруппированный по месяцам */}
      {grouped.length === 0 ? (
        <p className={styles.empty}>
          {search || activeFilter !== 'all' ? 'Ничего не найдено' : 'Расходов пока нет'}
        </p>
      ) : (
        <div className={styles.groups}>
          {grouped.map(([monthKey, items]) => {
            const monthTotal = items.reduce((sum, e) => sum + e.amount, 0)
            return (
              <div key={monthKey} className={styles.group}>
                <div className={styles.groupHeader}>
                  <span className={styles.groupMonth}>{formatMonthLabel(monthKey)}</span>
                  <span className={styles.groupTotal}>{symbol}{monthTotal.toFixed(2)}</span>
                </div>

                {items.map(expense => {
                  const cat = CATEGORIES.find(c => c.id === expense.category)
                  return (
                    <div key={expense.id} className={styles.itemWrap}>
                      <ExpenseItem
                        icon={cat?.icon ?? '📦'}
                        iconColor={cat?.color ?? '#95a5a6'}
                        name={expense.description}
                        meta={`${formatDate(expense.date)} · ${cat?.label}`}
                        amount={expense.amount}
                        onDelete={() => dispatch(deleteExpense(expense.id))}
                        onEdit={() => dispatch(openEditForm(expense))}
                      />
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>
      )}

    </div>
  )
}

export default Expenses
