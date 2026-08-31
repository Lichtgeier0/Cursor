import { describe, expect, it } from 'vitest'
import {
  addTodo,
  clearCompleted,
  filterTodos,
  remainingCount,
  removeTodo,
  toggleTodo,
  type Todo,
} from './todos'

function makeTodo(overrides: Partial<Todo> = {}): Todo {
  return {
    id: crypto.randomUUID(),
    title: 'Sample',
    completed: false,
    ...overrides,
  }
}

describe('todos', () => {
  it('adds a trimmed todo', () => {
    const result = addTodo([], '  Buy milk  ')
    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('Buy milk')
    expect(result[0].completed).toBe(false)
  })

  it('ignores blank titles', () => {
    expect(addTodo([], '   ')).toHaveLength(0)
  })

  it('toggles completion', () => {
    const todo = makeTodo()
    const toggled = toggleTodo([todo], todo.id)
    expect(toggled[0].completed).toBe(true)
    expect(toggleTodo(toggled, todo.id)[0].completed).toBe(false)
  })

  it('removes a todo', () => {
    const todo = makeTodo()
    expect(removeTodo([todo], todo.id)).toHaveLength(0)
  })

  it('clears completed todos', () => {
    const active = makeTodo()
    const done = makeTodo({ completed: true })
    expect(clearCompleted([active, done])).toEqual([active])
  })

  it('filters by status', () => {
    const active = makeTodo()
    const done = makeTodo({ completed: true })
    const all = [active, done]
    expect(filterTodos(all, 'all')).toEqual(all)
    expect(filterTodos(all, 'active')).toEqual([active])
    expect(filterTodos(all, 'completed')).toEqual([done])
  })

  it('counts remaining active todos', () => {
    const todos = [makeTodo(), makeTodo({ completed: true })]
    expect(remainingCount(todos)).toBe(1)
  })
})
