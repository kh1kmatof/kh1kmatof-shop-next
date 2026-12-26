import styles from './loading.module.css'

export default function Loading() {
  return (
    <div className={`container ${styles.wrap}`}>
      <div className={styles.banner} />
      <div className={styles.grid}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className={styles.card}>
            <div className={styles.img} />
            <div className={styles.line} />
            <div className={styles.line_short} />
            <div className={styles.btn} />
          </div>
        ))}
      </div>
    </div>
  )
}
