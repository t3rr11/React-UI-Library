import { Button } from '../Button/Button'

export interface HeaderProps {
  title?: string
  user?: {
    name: string
  }
  onLogin?: () => void
  onLogout?: () => void
  onCreateAccount?: () => void
}

export function Header({
  title = 'My App',
  user,
  onLogin,
  onLogout,
  onCreateAccount,
}: HeaderProps) {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">{title}</h1>
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <span className="text-sm text-gray-700">
                  Welcome, <b>{user.name}</b>!
                </span>
                <Button size="sm" variant="outline" onClick={onLogout}>
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Button size="sm" variant="outline" onClick={onLogin}>
                  Log in
                </Button>
                <Button size="sm" variant="primary" onClick={onCreateAccount}>
                  Sign up
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
