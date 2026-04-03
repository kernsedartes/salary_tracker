import styles from './Cards.module.scss'

interface Props{
    label: string
    value: string
    sub?: string
    subColor?: string
}

function Card({label, value, sub, subColor}: Props){
    return(
        <div className={styles.card}>
            <p className={styles.cardLabel}>{label}</p>
            <p className={styles.cardValue}>{value}</p>
            {sub && <p className={styles.cardSub} style={{color: subColor}}>{sub}</p>}
        </div>
    )
}

export default Card;
