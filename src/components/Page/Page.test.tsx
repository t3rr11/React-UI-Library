import '@testing-library/jest-dom/vitest'
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Page } from './Page'

describe('Page', () => {
  it('renders default welcome message', () => {
    render(<Page />)
    expect(screen.getByText('Welcome to your app')).toBeInTheDocument()
  })

  it('renders custom children', () => {
    render(
      <Page>
        <div>Custom Content</div>
      </Page>
    )
    expect(screen.getByText('Custom Content')).toBeInTheDocument()
    expect(screen.queryByText('Welcome to your app')).not.toBeInTheDocument()
  })

  it('passes user prop to Header', () => {
    const user = { name: 'Test User' }
    render(<Page user={user} />)
    expect(screen.getByText(/Test User/)).toBeInTheDocument()
  })
})
