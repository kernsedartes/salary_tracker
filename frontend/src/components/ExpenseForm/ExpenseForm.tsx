import styles from "./ExpenseForm.module.scss"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../../store/store"
import { addExpense, updateExpense } from "../../store/expensesSlice"
import { closeForm } from "../../store/uiSlice"
import { CURRENCY_SYMBOLS } from "../../store/settingsSlice"
import type { Category, Expense } from '../../types'

interface Props {
  readonly onClose: () => void
  readonly expense?: Expense
}

function ExpenseForm({ onClose, expense }: Props) {
  const dispatch = useDispatch<AppDispatch>()
  const currency = useSelector((state: RootState) => state.settings.currency)
  const symbol = CURRENCY_SYMBOLS[currency]
  const isEditing = expense !== undefined

  const [amount, setAmount] = useState(isEditing ? String(expense.amount) : '')
  const [description, setDescription] = useState(isEditing ? expense.description : '')
  const [date, setDate] = useState(isEditing ? expense.date : '')
  const [category, setCategory] = useState<Category>(isEditing ? expense.category : 'food')

  function handleSubmit() {
    if (isEditing) {
      dispatch(updateExpense({ ...expense, amount: Number.parseFloat(amount), description, date, category }))
    } else {
      dispatch(addExpense({ amount: Number.parseFloat(amount), description, date, category }))
    }
    dispatch(closeForm())
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>

        <div className={styles.header}>
          <p className={styles.title}>{isEditing ? 'Редактировать расход' : 'Новый расход'}</p>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div className={styles.form}>
          <div className={styles.inputs}>
            <div className={styles.amountWrap}>
              <span className={styles.currency}>{symbol}</span>
              <input
                className={`${styles.input} ${styles.amount}`}
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={e => setAmount(e.target.value)}
              />
            </div>
            <input
              className={styles.input}
              type="text"
              placeholder="Описание"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
            <input
              className={styles.input}
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
            />
          </div>

          <div className={styles.chips}>
            <button
              className={`${styles.chip} ${category === 'food' ? styles.chipActive : ''}`}
              onClick={() => setCategory('food')}>
              🍔 Еда
            </button>
            <button
              className={`${styles.chip} ${category === 'transport' ? styles.chipActive : ''}`}
              onClick={() => setCategory('transport')}
            >🚌 Транспорт</button>
            <button
              className={`${styles.chip} ${category === 'entertainment' ? styles.chipActive : ''}`}
              onClick={() => setCategory('entertainment')}
            >🎬 Развлечения</button>
            <button
              className={`${styles.chip} ${category === 'health' ? styles.chipActive : ''}`}
              onClick={() => setCategory('health')}
            >💊 Здоровье</button>
            <button
              className={`${styles.chip} ${category === 'shopping' ? styles.chipActive : ''}`}
              onClick={() => setCategory('shopping')}
            >🛍️ Покупки</button>
            <button
              className={`${styles.chip} ${category === 'other' ? styles.chipActive : ''}`}
              onClick={() => setCategory('other')}
            >📦 Другое</button>
          </div>

          <button className={styles.submitBtn} onClick={handleSubmit}>
            {isEditing ? 'Сохранить' : 'Добавить расход'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExpenseForm
