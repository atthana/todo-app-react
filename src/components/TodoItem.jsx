import styles from './TodoItem.module.css'

export function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`${styles.item} ${todo.done ? styles.done : ''}`}>
      <input
        type="checkbox"
        className={styles.checkbox}
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        aria-label={`mark ${todo.text} as done`}
      />
      <span className={styles.text}>{todo.text}</span>
      <button
        type="button"
        className={styles.deleteBtn}
        onClick={() => onDelete(todo.id)}
        aria-label={`delete ${todo.text}`}
      >
        ลบ
      </button>
    </li>
  )
}
