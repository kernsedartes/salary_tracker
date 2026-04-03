import styles from './ExpenseItem.module.scss'
import { useSelector } from 'react-redux'
import type { RootState } from '../../store/store'
import { CURRENCY_SYMBOLS } from '../../store/settingsSlice'

interface Props {
  readonly icon: string
  readonly iconColor: string
  readonly name: string
  readonly meta: string
  readonly amount: number
  readonly onDelete: () => void
  readonly onEdit?: () => void
}

function ExpenseItem({ icon, iconColor, name, meta, amount, onDelete, onEdit }: Props) {
  const currency = useSelector((state: RootState) => state.settings.currency)
  const symbol = CURRENCY_SYMBOLS[currency]

  return (
    <div className={styles.row}>
      <div className={styles.icon} style={{ background: `${iconColor}26` }}>{icon}</div>
      <div className={styles.info}>
        <p className={styles.name}>{name}</p>
        <p className={styles.meta}>{meta}</p>
      </div>
      <span className={styles.amount}>{symbol}{amount.toFixed(2)}</span>
      {onEdit && <button className={styles.editBtn} onClick={onEdit}>✎</button>}
      <button className={styles.delBtn} onClick={onDelete}>✕</button>
    </div>
  )
}

export default ExpenseItem
