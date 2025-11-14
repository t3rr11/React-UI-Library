import '@testing-library/jest-dom/vitest'
import userEvent from '@testing-library/user-event'
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Header } from './Header'

describe('Header', () => {
  it('renders title', () => {
    render(<Header title="Test App" />)
    expect(screen.getByText('Test App')).toBeInTheDocument()
  })

  it('shows login buttons when logged out', () => {
    render(<Header />)
    expect(screen.getByText('Log in')).toBeInTheDocument()
    expect(screen.getByText('Sign up')).toBeInTheDocument()
  })

  it('shows user name and logout when logged in', () => {
    const user = { name: 'John Doe' }
    render(<Header user={user} />)
    expect(screen.getByText(/John Doe/)).toBeInTheDocument()
    expect(screen.getByText('Log out')).toBeInTheDocument()
  })

  it('calls onLogin when login button clicked', async () => {
    const onLogin = vi.fn()
    render(<Header onLogin={onLogin} />)
    
    await userEvent.click(screen.getByText('Log in'))
    expect(onLogin).toHaveBeenCalledTimes(1)
  })

  it('calls onLogout when logout button clicked', async () => {
    const onLogout = vi.fn()
    const user = { name: 'John Doe' }
    render(<Header user={user} onLogout={onLogout} />)
    
    await userEvent.click(screen.getByText('Log out'))
    expect(onLogout).toHaveBeenCalledTimes(1)
  })
})
