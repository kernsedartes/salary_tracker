import styles from "./ExpenseForm.module.css"
import { useState } from "react"
import type { Category } from '../../types'

interface Props {
  readonly onClose: () => void
  readonly onAdd: (expense: {amount: number, description: string, date:string, category: Category}) => void
}


function ExpenseForm({onClose, onAdd}: Props){
    const [amount, setAmount] = useState('')
    const [description, setDescription] = useState('')
    const [date, setDate] = useState('')
    const [category, setCategory] = useState<Category>('food')

    function handleSubmit() {
        onAdd({
            amount: Number.parseFloat(amount),
            description,
            date,
            category
        })
        onClose()
    }

    return (
        <div className={styles.overlay}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>

                <div className={styles.header}>
                    <p className={styles.title}>Новый расход</p>
                    <button className={styles.closeBtn} onClick={onClose}>✕</button>
                </div>

                <div className={styles.form}>
                    <div className={styles.inputs}>
                        <div className={styles.amountWrap}>
                            <span className={styles.currency}>€</span>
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

                    <button className={styles.submitBtn} onClick={handleSubmit}>Добавить расход</button>
                </div>
            </div>
        </div>
    )
}

export default ExpenseForm;