import {
  AddTodoForm,
  FilterButtons,
  TodoList,
  TodoStats,
} from './components'
import { useTodos } from './hooks/useTodos'
import styles from './App.module.css'

export default function App() {
  const {
    visibleTodos,
    filter,
    doneCount,
    totalCount,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  } = useTodos()

  return (
    <main className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Todo List</h1>
        <p className={styles.subtitle}>React 101 + LocalStorage</p>
      </header>

      <TodoStats
        doneCount={doneCount}
        totalCount={totalCount}
        onClearCompleted={clearCompleted}
      />

      <AddTodoForm onAdd={addTodo} />
      <FilterButtons current={filter} onChange={setFilter} />
      <TodoList
        todos={visibleTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </main>
  )
}
