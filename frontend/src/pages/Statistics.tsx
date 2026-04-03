import styles from './Statistics.module.scss'
import { useEffect, useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../store/store'
import { fetchExpenses } from '../store/expensesSlice'
import { CURRENCY_SYMBOLS } from '../store/settingsSlice'
import { CATEGORIES } from '../constants'

// ─── Вспомогательные функции ──────────────────────────────────────────────────

// Возвращает массив последних N месяцев в виде объектов { key: "2026-04", label: "апр" }
function getLastMonths(n: number) {
  const now = new Date()
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (n - 1 - i), 1)
    return {
      key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`,
      label: d.toLocaleString('ru-RU', { month: 'short' }),
    }
  })
}

// Рисует дугу пончика (donut) через SVG path
// cx/cy — центр, r — радиус, startAngle/endAngle — углы в градусах
function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const toRad = (deg: number) => (deg - 90) * (Math.PI / 180)
  const x1 = cx + r * Math.cos(toRad(startAngle))
  const y1 = cy + r * Math.sin(toRad(startAngle))
  const x2 = cx + r * Math.cos(toRad(endAngle))
  const y2 = cy + r * Math.sin(toRad(endAngle))
  const large = endAngle - startAngle > 180 ? 1 : 0
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`
}

// ─── Компонент ────────────────────────────────────────────────────────────────

function Statistics() {
  const { items: expenses, status } = useSelector((state: RootState) => state.expenses)
  const currency = useSelector((state: RootState) => state.settings.currency)
  const dispatch = useDispatch<AppDispatch>()
  const symbol = CURRENCY_SYMBOLS[currency]

  useEffect(() => {
    if (expenses.length === 0 && status === 'idle') {
      dispatch(fetchExpenses())
    }
  }, [dispatch, expenses.length, status])

  // ── Итоги ──────────────────────────────────────────────────────────────────
  const summary = useMemo(() => {
    const now = new Date()
    const thisMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`

    const thisMonth = expenses
      .filter(e => e.date.startsWith(thisMonthKey))
      .reduce((s, e) => s + e.amount, 0)

    const last6 = getLastMonths(6)
    const monthTotals = last6.map(m =>
      expenses.filter(e => e.date.startsWith(m.key)).reduce((s, e) => s + e.amount, 0)
    )
    const avgMonthly = monthTotals.reduce((s, v) => s + v, 0) / 6

    const biggest = expenses.reduce<typeof expenses[0] | null>(
      (max, e) => (!max || e.amount > max.amount ? e : max), null
    )

    return { thisMonth, avgMonthly, biggest }
  }, [expenses])

  // ── Данные для столбчатого графика (последние 6 месяцев) ───────────────────
  const monthlyData = useMemo(() => {
    const months = getLastMonths(6)
    return months.map(m => ({
      ...m,
      total: expenses.filter(e => e.date.startsWith(m.key)).reduce((s, e) => s + e.amount, 0),
    }))
  }, [expenses])

  const maxMonthly = Math.max(...monthlyData.map(m => m.total), 1)

  // ── Данные для пончика (по категориям) ────────────────────────────────────
  const categoryData = useMemo(() => {
    const total = expenses.reduce((s, e) => s + e.amount, 0)
    return CATEGORIES
      .map(cat => ({
        ...cat,
        amount: expenses.filter(e => e.category === cat.id).reduce((s, e) => s + e.amount, 0),
      }))
      .filter(c => c.amount > 0)
      .sort((a, b) => b.amount - a.amount)
      .map(c => ({ ...c, pct: total > 0 ? (c.amount / total) * 100 : 0 }))
  }, [expenses])

  const totalAmount = categoryData.reduce((s, c) => s + c.amount, 0)

  // Строим дуги пончика: накапливаем угол для каждой категории
  let currentAngle = 0
  const donutArcs = categoryData.map(cat => {
    const sweep = (cat.pct / 100) * 360
    const arc = { ...cat, startAngle: currentAngle, endAngle: currentAngle + sweep - 1 }
    currentAngle += sweep
    return arc
  })

  if (expenses.length === 0 && status !== 'loading') {
    return <p className={styles.empty}>Добавь расходы, чтобы увидеть статистику</p>
  }

  return (
    <div className={styles.page}>
      <p className={styles.title}>Статистика</p>

      {/* ── Итоги ── */}
      <div className={styles.summaryCards}>
        <div className={styles.summaryCard}>
          <p className={styles.summaryLabel}>Этот месяц</p>
          <p className={styles.summaryValue}>{symbol}{summary.thisMonth.toFixed(2)}</p>
          <p className={styles.summarySub}>
            {new Date().toLocaleString('ru-RU', { month: 'long', year: 'numeric' })}
          </p>
        </div>
        <div className={styles.summaryCard}>
          <p className={styles.summaryLabel}>Среднее в месяц</p>
          <p className={styles.summaryValue}>{symbol}{summary.avgMonthly.toFixed(2)}</p>
          <p className={styles.summarySub}>за последние 6 месяцев</p>
        </div>
        <div className={styles.summaryCard}>
          <p className={styles.summaryLabel}>Самый крупный</p>
          <p className={styles.summaryValue}>
            {summary.biggest ? `${symbol}${summary.biggest.amount.toFixed(2)}` : '—'}
          </p>
          <p className={styles.summarySub}>{summary.biggest?.description ?? ''}</p>
        </div>
      </div>

      {/* ── Столбчатый график: расходы по месяцам ── */}
      <div className={styles.section}>
        <p className={styles.sectionTitle}>Расходы по месяцам</p>
        <div className={styles.barChart}>
          {monthlyData.map(m => (
            <div key={m.key} className={styles.barCol}>
              <span className={styles.barValue}>
                {m.total > 0 ? `${symbol}${m.total.toFixed(0)}` : ''}
              </span>
              <div className={styles.barTrack}>
                <div
                  className={styles.barFillV}
                  style={{ height: `${(m.total / maxMonthly) * 100}%` }}
                />
              </div>
              <span className={styles.barLabel}>{m.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Пончик: по категориям ── */}
      {categoryData.length > 0 && (
        <div className={styles.section}>
          <p className={styles.sectionTitle}>По категориям</p>
          <div className={styles.categoryGrid}>

            {/* SVG-пончик */}
            <svg viewBox="0 0 120 120" className={styles.donut}>
              {donutArcs.map(arc => (
                <path
                  key={arc.id}
                  d={describeArc(60, 60, 46, arc.startAngle, arc.endAngle)}
                  fill="none"
                  stroke={arc.color}
                  strokeWidth="14"
                  strokeLinecap="round"
                />
              ))}
              {/* Текст в центре пончика */}
              <text x="60" y="56" className={styles.donutTotal} textAnchor="middle">{symbol}{totalAmount.toFixed(0)}</text>
              <text x="60" y="70" className={styles.donutSub} textAnchor="middle">итого</text>
            </svg>

            {/* Легенда */}
            <div className={styles.categoryList}>
              {categoryData.map(cat => (
                <div key={cat.id} className={styles.categoryRow}>
                  <div className={styles.categoryMeta}>
                    <span className={styles.categoryName}>{cat.icon} {cat.label}</span>
                    <span className={styles.categoryAmt}>{symbol}{cat.amount.toFixed(2)}</span>
                  </div>
                  <div className={styles.bar}>
                    <div className={styles.barFill} style={{ width: `${cat.pct}%`, background: cat.color }} />
                  </div>
                  <span className={styles.categoryPct}>{cat.pct.toFixed(1)}%</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}
    </div>
  )
}

export default Statistics
