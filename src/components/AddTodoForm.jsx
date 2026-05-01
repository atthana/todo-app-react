import { useRef, useState } from 'react'
import styles from './AddTodoForm.module.css'

export function AddTodoForm({ onAdd }) {
  const [text, setText] = useState('')
  const inputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
    inputRef.current?.focus()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        className={styles.input}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="เพิ่ม todo..."
        autoFocus
      />
      <button type="submit" className={styles.submitBtn} disabled={!text.trim()}>
        เพิ่ม
      </button>
    </form>
  )
}
