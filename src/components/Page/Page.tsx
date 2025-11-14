import type { ReactNode } from 'react'
import { Header } from '../Header/Header'
import { Card } from '../Card/Card'

export interface PageProps {
  user?: {
    name: string
  }
  onLogin?: () => void
  onLogout?: () => void
  onCreateAccount?: () => void
  children?: ReactNode
}

export function Page({ user, onLogin, onLogout, onCreateAccount, children }: PageProps) {
  return (
    <div className="bg-gray-50 pb-10">
      <Header
        user={user}
        onLogin={onLogin}
        onLogout={onLogout}
        onCreateAccount={onCreateAccount}
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children || (
          <div className="space-y-8">
            <div className="text-center py-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Welcome to your app
              </h2>
              <p className="text-lg text-gray-600">
                Start building amazing things with our UI library
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card
                title="Getting Started"
                description="Learn the basics of our component library"
                variant="default"
              >
                <p className="text-sm">
                  Explore our components and start building your application.
                </p>
              </Card>
              <Card
                title="Examples"
                description="Real-world examples and patterns"
                variant="bordered"
              >
                <p className="text-sm">
                  Browse through example implementations and best practices.
                </p>
              </Card>
              <Card
                title="Documentation"
                description="Comprehensive guides and API references"
                variant="elevated"
              >
                <p className="text-sm">
                  Find detailed documentation for all available components.
                </p>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
