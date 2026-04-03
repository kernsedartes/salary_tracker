import styles from "./ExpenseList.module.scss"
import ExpenseItem from "./ExpenseItem";
import type { Category, Expense } from "../../types";
import { CATEGORIES } from '../../constants'
import { useState } from "react";


interface Props{
    readonly expenses: Expense[]
    readonly onDelete: (id: number) => void
}

const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('ru-RU', {day: 'numeric', month: 'short'})
}

function ExpenseList({expenses, onDelete}: Props){
    const [activeFilter, setActiveFilter] = useState<Category | 'all'>('all')

    const filtered = activeFilter === 'all' ? expenses : expenses.filter(e => e.category === activeFilter)

    return (
        <div className={styles.container}>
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
            <div className={styles.list}>
                {filtered.map(
                    expense => {
                        const cat = CATEGORIES.find(c => c.id === expense.category)
                        return(
                            <ExpenseItem 
                            key={expense.id}
                            icon={cat?.icon ?? '📦'}
                            iconColor={cat?.color ?? '#95a5a6'}
                            name={expense.description}
                            meta={`${formatDate(expense.date)} · ${cat?.label}`}
                            amount={expense.amount}
                            onDelete={() => onDelete(expense.id)}
                            />
                        )
                    }
                )}
            </div>
        </div>
    )
}

export default ExpenseList;