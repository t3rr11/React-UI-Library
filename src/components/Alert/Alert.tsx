import type { ReactNode, HTMLAttributes } from 'react'

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'info' | 'warning' | 'error'
  title?: string
  children?: ReactNode
}

export function Alert({
  variant = 'default',
  title,
  children,
  className = '',
  ...props
}: AlertProps) {
  const variantStyles = {
    default: 'bg-gray-50 border-gray-200 text-gray-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    error: 'bg-red-50 border-red-200 text-red-800',
  }

  return (
    <div
      role="alert"
      className={`border rounded px-4 py-3 ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {title && <strong className="font-semibold">{title}: </strong>}
      {children}
    </div>
  )
}
