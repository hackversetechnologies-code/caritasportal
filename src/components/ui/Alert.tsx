import { clsx } from 'clsx'
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react'

type AlertType = 'info' | 'success' | 'warning' | 'error'

const config: Record<AlertType, { icon: React.ElementType; classes: string }> = {
  info: { icon: Info, classes: 'bg-blue-50 text-blue-800 border border-blue-200' },
  success: { icon: CheckCircle, classes: 'bg-green-50 text-green-800 border border-green-200' },
  warning: { icon: AlertTriangle, classes: 'bg-amber-50 text-amber-800 border border-amber-200' },
  error: { icon: AlertCircle, classes: 'bg-red-50 text-red-800 border border-red-200' },
}

export function Alert({ type = 'info', children, onClose, className }: {
  type?: AlertType
  children: React.ReactNode
  onClose?: () => void
  className?: string
}) {
  const { icon: Icon, classes } = config[type]
  return (
    <div className={clsx('flex items-start gap-3 px-4 py-3 rounded-lg text-sm', classes, className)}>
      <Icon size={16} className="mt-0.5 shrink-0" />
      <div className="flex-1">{children}</div>
      {onClose && (
        <button onClick={onClose} className="shrink-0 opacity-60 hover:opacity-100 transition-opacity">
          <X size={14} />
        </button>
      )}
    </div>
  )
}
