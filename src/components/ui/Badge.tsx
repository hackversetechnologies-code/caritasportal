import { clsx } from 'clsx'

type BadgeVariant = 'pending' | 'approved' | 'rejected' | 'compulsory' | 'elective' | 'info' | 'default'

const variants: Record<BadgeVariant, string> = {
  pending: 'bg-amber-50 text-amber-800 border border-amber-200',
  approved: 'bg-green-50 text-green-800 border border-green-200',
  rejected: 'bg-red-50 text-red-800 border border-red-200',
  compulsory: 'bg-red-50 text-red-800 border border-red-200',
  elective: 'bg-blue-50 text-blue-800 border border-blue-200',
  info: 'bg-gray-100 text-gray-700 border border-gray-200',
  default: 'bg-gray-100 text-gray-600 border border-gray-200',
}

export function Badge({ variant = 'default', children, className }: {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
}) {
  return (
    <span className={clsx(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
      variants[variant],
      className
    )}>
      {children}
    </span>
  )
}
