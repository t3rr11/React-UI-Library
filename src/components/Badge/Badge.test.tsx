import '@testing-library/jest-dom/vitest'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Badge } from './Badge'

describe('Badge', () => {
  it('renders children content', () => {
    render(<Badge>Test badge</Badge>)
    expect(screen.getByText('Test badge')).toBeInTheDocument()
  })

  it('applies default variant styles', () => {
    const { container } = render(<Badge>Default</Badge>)
    const badge = container.firstChild as HTMLElement
    expect(badge.className).toContain('bg-gray-200')
    expect(badge.className).toContain('text-gray-800')
  })

  it('applies success variant styles', () => {
    const { container } = render(<Badge variant="success">Success</Badge>)
    const badge = container.firstChild as HTMLElement
    expect(badge.className).toContain('bg-green-100')
    expect(badge.className).toContain('text-green-800')
  })

  it('applies info variant styles', () => {
    const { container } = render(<Badge variant="info">Info</Badge>)
    const badge = container.firstChild as HTMLElement
    expect(badge.className).toContain('bg-blue-100')
    expect(badge.className).toContain('text-blue-800')
  })

  it('applies warning variant styles', () => {
    const { container } = render(<Badge variant="warning">Warning</Badge>)
    const badge = container.firstChild as HTMLElement
    expect(badge.className).toContain('bg-yellow-100')
    expect(badge.className).toContain('text-yellow-800')
  })

  it('applies error variant styles', () => {
    const { container } = render(<Badge variant="error">Error</Badge>)
    const badge = container.firstChild as HTMLElement
    expect(badge.className).toContain('bg-red-100')
    expect(badge.className).toContain('text-red-800')
  })

  it('has rounded-full class for pill shape', () => {
    const { container } = render(<Badge>Badge</Badge>)
    const badge = container.firstChild as HTMLElement
    expect(badge.className).toContain('rounded-full')
  })

  it('accepts custom className', () => {
    const { container } = render(<Badge className="custom-class">Badge</Badge>)
    const badge = container.firstChild as HTMLElement
    expect(badge.className).toContain('custom-class')
  })

  it('forwards HTML attributes', () => {
    const { container } = render(<Badge data-testid="my-badge">Badge</Badge>)
    const badge = container.firstChild as HTMLElement
    expect(badge.getAttribute('data-testid')).toBe('my-badge')
  })

  it('renders as a span element', () => {
    const { container } = render(<Badge>Badge</Badge>)
    expect(container.firstChild?.nodeName).toBe('SPAN')
  })
})
