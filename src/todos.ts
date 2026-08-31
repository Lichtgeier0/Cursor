export interface Todo {
  id: string
  title: string
  completed: boolean
}

export type Filter = 'all' | 'active' | 'completed'

export function addTodo(todos: Todo[], title: string): Todo[] {
  const trimmed = title.trim()
  if (trimmed.length === 0) return todos
  const todo: Todo = {
    id: crypto.randomUUID(),
    title: trimmed,
    completed: false,
  }
  return [...todos, todo]
}

export function toggleTodo(todos: Todo[], id: string): Todo[] {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo,
  )
}

export function removeTodo(todos: Todo[], id: string): Todo[] {
  return todos.filter((todo) => todo.id !== id)
}

export function clearCompleted(todos: Todo[]): Todo[] {
  return todos.filter((todo) => !todo.completed)
}

export function filterTodos(todos: Todo[], filter: Filter): Todo[] {
  switch (filter) {
    case 'active':
      return todos.filter((todo) => !todo.completed)
    case 'completed':
      return todos.filter((todo) => todo.completed)
    case 'all':
    default:
      return todos
  }
}

export function remainingCount(todos: Todo[]): number {
  return todos.filter((todo) => !todo.completed).length
}
