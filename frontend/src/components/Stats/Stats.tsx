import styles from "./Stats.module.scss"
import { useSelector } from "react-redux"
import ExpenseList from "../ExpenseList/ExpenseList"
import type { Expense } from "../../types"
import type { RootState } from "../../store/store"
import { CATEGORIES } from "../../constants"
import Card from "../../Cards/Card"
import { formatValue } from "../../utils"
import { CURRENCY_SYMBOLS } from "../../store/settingsSlice"

interface Props {
  readonly onAdd: () => void
  readonly onDelete: (id: number) => void
  readonly expenses: Expense[]
}

function Stats({ onAdd, expenses, onDelete }: Props) {
  const currency = useSelector((state: RootState) => state.settings.currency)
  const symbol = CURRENCY_SYMBOLS[currency]

  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount
    return acc
  }, {} as Record<string, number>)

  const total = expenses.reduce((acc, e) => acc + e.amount, 0)
  const count = expenses.length
  const average = count > 0 ? total / count : 0
  const topCategory = CATEGORIES
    .filter(cat => byCategory[cat.id])
    .sort((a, b) => byCategory[b.id] - byCategory[a.id])[0]
  const now = new Date()
  const month = now.toLocaleString('ru-RU', { month: 'long' })
  const year = now.getFullYear()

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.left}>
          <p className={styles.month}>{month} {year}</p>
          <p className={styles.total}>{symbol}{total.toFixed(2)}</p>
          <p className={styles.most}>Больше всего: <span className={styles.topic}>{topCategory?.icon} {topCategory?.label}</span></p>
        </div>
        <div className={styles.right}>
          <button className={styles.addBtn} onClick={onAdd}>+ Добавить расход</button>
        </div>
      </div>

      <div className={styles.cards}>
        <Card label="Итого" value={formatValue(total, symbol)} sub="этот месяц" />
        <Card label="Транзакций" value={formatValue(count)} sub="записей" />
        <Card label="Среднее" value={formatValue(average, symbol)} sub="за расход" />
        <Card
          label="Топ категория"
          value={topCategory ? `${topCategory.icon} ${topCategory.label}` : '-'}
          sub={topCategory ? `${symbol}${byCategory[topCategory.id].toFixed(2)}` : ''}
          subColor="#e8c34a"
        />
      </div>

      <div className={styles.bottom}>
        <div className={styles.breakdown}>
          <p className={styles.blockLabel}>Топ категорий</p>
          {CATEGORIES
            .filter(cat => byCategory[cat.id])
            .sort((a, b) => byCategory[b.id] - byCategory[a.id])
            .map(cat => (
              <div key={cat.id} className={styles.row}>
                <span className={styles.catName}>{cat.icon} {cat.label}</span>
                <div className={styles.bar}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${(byCategory[cat.id] / total) * 100}%`, background: cat.color }}
                  />
                </div>
                <span className={styles.catAmt}>{symbol}{byCategory[cat.id].toFixed(2)}</span>
              </div>
            ))}
        </div>
        <ExpenseList expenses={expenses} onDelete={onDelete} />
      </div>
    </div>
  )
}

export default Stats
