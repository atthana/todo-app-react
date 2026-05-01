
import styles from './FilterButtons.module.css'
import { FILTER_LIST, FILTER_LABELS } from '../constants/filters'

export function FilterButtons({ current, onChange }) {
  return (
    <div className={styles.group} role="group" aria-label="filter todos">
      {FILTER_LIST.map((f) => (
        <button
          key={f}
          type="button"
          className={`${styles.btn} ${current === f ? styles.active : ''}`}
          onClick={() => onChange(f)}
          aria-pressed={current === f}
        >
          {FILTER_LABELS[f]}
        </button>
      ))}
    </div>
  )
}
