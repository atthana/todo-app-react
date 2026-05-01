import styles from './TodoStats.module.css'

export function TodoStats({ doneCount, totalCount, onClearCompleted }) {
  const hasCompleted = doneCount > 0

  return (
    <div className={styles.stats}>
      <span>
        เสร็จแล้ว <strong>{doneCount}</strong> / {totalCount} รายการ
      </span>
      {hasCompleted && (
        <button
          type="button"
          className={styles.clearBtn}
          onClick={onClearCompleted}
        >
          ลบที่เสร็จแล้ว
        </button>
      )}
    </div>
  )
}
