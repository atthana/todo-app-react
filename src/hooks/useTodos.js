import { useCallback, useMemo } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '../constants/storage'
import { FILTERS } from '../constants/filters'
import { filterTodos, countDone } from '../utils/filterTodos'
import { createTodo } from '../utils/createTodo'

const DEFAULT_TODOS = [
  { id: 'seed-1', text: 'ศึกษา React', done: true, createdAt: '2026-04-29T00:00:00.000Z' },
  { id: 'seed-2', text: 'ทำ Workshop นี้ให้จบ', done: false, createdAt: '2026-04-29T00:00:00.000Z' },
  { id: 'seed-3', text: 'เขียน Frontend แอพแรก', done: false, createdAt: '2026-04-29T00:00:00.000Z' },
]

/**
 * Domain-level hook สำหรับ todo list
 *
 * รวม state + business logic ไว้ที่เดียว ทำให้ component แค่เรียก hook
 * แล้วใช้ค่าที่ return กลับมา ไม่ต้องสนว่า persist ที่ไหน หรือ filter ยังไง
 *
 * นึกภาพเหมือน "service class" ใน Spring / Django ที่ UI เรียก method,
 * ไม่ต้องรู้ implementation ข้างใน
 */
export function useTodos() {
  const [todos, setTodos] = useLocalStorage(STORAGE_KEYS.TODOS, DEFAULT_TODOS)
  const [filter, setFilter] = useLocalStorage(STORAGE_KEYS.FILTER, FILTERS.ALL)

  const addTodo = useCallback((text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos((prev) => [...prev, createTodo(trimmed)])
  }, [setTodos])

  const toggleTodo = useCallback((id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    )
  }, [setTodos])

  const deleteTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }, [setTodos])

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.done))
  }, [setTodos])

  // Derived data: ใช้ useMemo กันคำนวณซ้ำเมื่อ todos/filter ไม่เปลี่ยน
  const visibleTodos = useMemo(() => filterTodos(todos, filter), [todos, filter])
  const doneCount = useMemo(() => countDone(todos), [todos])

  return {
    todos,
    visibleTodos,
    filter,
    doneCount,
    totalCount: todos.length,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  }
}
