import type { ReactNode, HTMLAttributes } from 'react'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  children?: ReactNode
  variant?: 'default' | 'bordered' | 'elevated'
}

export function Card({
  title,
  description,
  children,
  variant = 'default',
  className = '',
  ...props
}: CardProps) {
  const variantClasses = {
    default: 'bg-white',
    bordered: 'bg-white border border-gray-200',
    elevated: 'bg-white shadow-lg',
  }

  return (
    <div
      className={`rounded-lg p-6 ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      )}
      {description && (
        <p className="text-sm text-gray-600 mb-4">{description}</p>
      )}
      {children && <div className="text-gray-800">{children}</div>}
    </div>
  )
}
