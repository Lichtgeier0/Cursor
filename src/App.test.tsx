import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('<App />', () => {
  it('adds a todo and updates the remaining count', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByLabelText('New todo')
    await user.type(input, 'Write tests')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(screen.getByText('Write tests')).toBeInTheDocument()
    expect(screen.getByText('1 item left')).toBeInTheDocument()
  })

  it('completes a todo and filters it out of the active view', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByLabelText('New todo')
    await user.type(input, 'Ship it')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    await user.click(screen.getByRole('checkbox'))
    expect(screen.getByText('0 items left')).toBeInTheDocument()

    await user.click(screen.getByRole('tab', { name: 'active' }))
    expect(screen.queryByText('Ship it')).not.toBeInTheDocument()
    expect(screen.getByText('Nothing here yet.')).toBeInTheDocument()
  })
})
