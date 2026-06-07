import { clsx } from 'clsx'

export function Card({ children, className, padding = true }: {
  children: React.ReactNode
  className?: string
  padding?: boolean
}) {
  return (
    <div className={clsx(
      'bg-white border border-gray-200 rounded-xl',
      padding && 'p-5',
      className
    )}>
      {children}
    </div>
  )
}

export function CardHeader({ children, className, action }: {
  children: React.ReactNode
  className?: string
  action?: React.ReactNode
}) {
  return (
    <div className={clsx('flex items-center justify-between pb-4 mb-4 border-b border-gray-100', className)}>
      <div className="flex items-center gap-2.5 text-gray-900 font-semibold text-[15px]">
        {children}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
