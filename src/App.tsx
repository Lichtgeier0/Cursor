import { useMemo, useState } from 'react'
import {
  addTodo,
  clearCompleted,
  filterTodos,
  remainingCount,
  removeTodo,
  toggleTodo,
  type Filter,
  type Todo,
} from './todos'
import './App.css'

const FILTERS: Filter[] = ['all', 'active', 'completed']

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const visibleTodos = useMemo(
    () => filterTodos(todos, filter),
    [todos, filter],
  )
  const remaining = remainingCount(todos)

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setTodos((current) => addTodo(current, draft))
    setDraft('')
  }

  return (
    <main className="app">
      <h1 className="app__title">Cursor Todo</h1>
      <p className="app__subtitle">
        A small starter app used to validate the Cloud Agent environment.
      </p>

      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          className="todo-form__input"
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="What needs to be done?"
          aria-label="New todo"
        />
        <button className="todo-form__button" type="submit">
          Add
        </button>
      </form>

      <div className="filters" role="tablist" aria-label="Filter todos">
        {FILTERS.map((option) => (
          <button
            key={option}
            role="tab"
            aria-selected={filter === option}
            className={
              filter === option ? 'filters__button filters__button--active' : 'filters__button'
            }
            onClick={() => setFilter(option)}
          >
            {option}
          </button>
        ))}
      </div>

      {visibleTodos.length === 0 ? (
        <p className="todo-list__empty">Nothing here yet.</p>
      ) : (
        <ul className="todo-list">
          {visibleTodos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <label className="todo-item__label">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => setTodos((current) => toggleTodo(current, todo.id))}
                />
                <span
                  className={
                    todo.completed
                      ? 'todo-item__title todo-item__title--done'
                      : 'todo-item__title'
                  }
                >
                  {todo.title}
                </span>
              </label>
              <button
                className="todo-item__delete"
                aria-label={`Delete ${todo.title}`}
                onClick={() => setTodos((current) => removeTodo(current, todo.id))}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      <footer className="app__footer">
        <span>{remaining} item{remaining === 1 ? '' : 's'} left</span>
        <button
          className="app__clear"
          onClick={() => setTodos((current) => clearCompleted(current))}
        >
          Clear completed
        </button>
      </footer>
    </main>
  )
}

export default App
