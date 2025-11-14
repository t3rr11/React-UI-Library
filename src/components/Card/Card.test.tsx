import '@testing-library/jest-dom/vitest'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Card } from './Card'

describe('Card', () => {
  it('renders with title', () => {
    render(<Card title="Test Title" />)
    expect(screen.getByText('Test Title')).toBeInTheDocument()
  })

  it('renders with description', () => {
    render(<Card description="Test description" />)
    expect(screen.getByText('Test description')).toBeInTheDocument()
  })

  it('renders with title and description', () => {
    render(<Card title="Test Title" description="Test description" />)
    expect(screen.getByText('Test Title')).toBeInTheDocument()
    expect(screen.getByText('Test description')).toBeInTheDocument()
  })

  it('renders children content', () => {
    render(
      <Card>
        <p>Child content</p>
      </Card>
    )
    expect(screen.getByText('Child content')).toBeInTheDocument()
  })

  it('renders all content together', () => {
    render(
      <Card title="Title" description="Description">
        <p>Children</p>
      </Card>
    )
    expect(screen.getByText('Title')).toBeInTheDocument()
    expect(screen.getByText('Description')).toBeInTheDocument()
    expect(screen.getByText('Children')).toBeInTheDocument()
  })

  it('applies default variant classes', () => {
    const { container } = render(<Card title="Test" />)
    const card = container.firstChild as HTMLElement
    expect(card.className).toContain('bg-white')
  })

  it('applies bordered variant classes', () => {
    const { container } = render(<Card title="Test" variant="bordered" />)
    const card = container.firstChild as HTMLElement
    expect(card.className).toContain('border')
  })

  it('applies elevated variant classes', () => {
    const { container } = render(<Card title="Test" variant="elevated" />)
    const card = container.firstChild as HTMLElement
    expect(card.className).toContain('shadow-lg')
  })

  it('accepts custom className', () => {
    const { container } = render(<Card title="Test" className="custom-class" />)
    const card = container.firstChild as HTMLElement
    expect(card.className).toContain('custom-class')
  })

  it('forwards HTML attributes', () => {
    const { container } = render(<Card title="Test" data-testid="my-card" />)
    const card = container.firstChild as HTMLElement
    expect(card.getAttribute('data-testid')).toBe('my-card')
  })
})
