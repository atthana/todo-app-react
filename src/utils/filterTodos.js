import { FILTERS } from '../constants/filters'

export function filterTodos(todos, filter) {
  switch (filter) {
    case FILTERS.ACTIVE:
      return todos.filter((todo) => !todo.done)
    case FILTERS.DONE:
      return todos.filter((todo) => todo.done)
    case FILTERS.ALL:
    default:
      return todos
  }
}

export function countDone(todos) {
  return todos.reduce((acc, todo) => (todo.done ? acc + 1 : acc), 0)
}
