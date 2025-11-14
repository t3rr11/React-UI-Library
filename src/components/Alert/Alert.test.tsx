import '@testing-library/jest-dom/vitest'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Alert } from './Alert'

describe('Alert', () => {
  it('renders children content', () => {
    render(<Alert>Test alert message</Alert>)
    expect(screen.getByText('Test alert message')).toBeInTheDocument()
  })

  it('renders with title', () => {
    render(<Alert title="Success">Operation completed</Alert>)
    expect(screen.getByText(/Success/)).toBeInTheDocument()
    expect(screen.getByText(/Operation completed/)).toBeInTheDocument()
  })

  it('applies default variant styles', () => {
    const { container } = render(<Alert>Message</Alert>)
    const alert = container.firstChild as HTMLElement
    expect(alert.className).toContain('bg-gray-50')
    expect(alert.className).toContain('border-gray-200')
  })

  it('applies success variant styles', () => {
    const { container } = render(<Alert variant="success">Success message</Alert>)
    const alert = container.firstChild as HTMLElement
    expect(alert.className).toContain('bg-green-50')
    expect(alert.className).toContain('border-green-200')
  })

  it('applies info variant styles', () => {
    const { container } = render(<Alert variant="info">Info message</Alert>)
    const alert = container.firstChild as HTMLElement
    expect(alert.className).toContain('bg-blue-50')
    expect(alert.className).toContain('border-blue-200')
  })

  it('applies warning variant styles', () => {
    const { container } = render(<Alert variant="warning">Warning message</Alert>)
    const alert = container.firstChild as HTMLElement
    expect(alert.className).toContain('bg-yellow-50')
    expect(alert.className).toContain('border-yellow-200')
  })

  it('applies error variant styles', () => {
    const { container } = render(<Alert variant="error">Error message</Alert>)
    const alert = container.firstChild as HTMLElement
    expect(alert.className).toContain('bg-red-50')
    expect(alert.className).toContain('border-red-200')
  })

  it('accepts custom className', () => {
    const { container } = render(<Alert className="custom-class">Message</Alert>)
    const alert = container.firstChild as HTMLElement
    expect(alert.className).toContain('custom-class')
  })

  it('forwards HTML attributes', () => {
    const { container } = render(<Alert data-testid="my-alert">Message</Alert>)
    const alert = container.firstChild as HTMLElement
    expect(alert.getAttribute('data-testid')).toBe('my-alert')
  })

  it('has role="alert" for accessibility', () => {
    const { container } = render(<Alert>Message</Alert>)
    const alert = container.firstChild as HTMLElement
    expect(alert.getAttribute('role')).toBe('alert')
  })
})
