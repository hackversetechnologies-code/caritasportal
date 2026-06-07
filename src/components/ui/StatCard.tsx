import { clsx } from 'clsx'

export function StatCard({ label, value, sub, accent, progress }: {
  label: string
  value: string | number
  sub?: string
  accent?: 'red' | 'green' | 'amber' | 'default'
  progress?: { value: number; max: number }
}) {
  const accentColors = {
    red: 'text-red-700',
    green: 'text-green-700',
    amber: 'text-amber-700',
    default: 'text-gray-900',
  }
  const fillColors = {
    red: 'bg-red-600',
    green: 'bg-green-600',
    amber: 'bg-amber-500',
    default: 'bg-gray-500',
  }
  const color = accent || 'default'
  const pct = progress ? Math.min(Math.round((progress.value / progress.max) * 100), 100) : 0

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4">
      <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">{label}</p>
      <p className={clsx('text-2xl font-semibold leading-none', accentColors[color])}>{value}</p>
      {sub && <p className="text-[11px] text-gray-400 mt-1.5">{sub}</p>}
      {progress && (
        <div className="mt-2.5 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={clsx('h-full rounded-full transition-all duration-500', fillColors[color])}
            style={{ width: `${pct}%` }}
          />
        </div>
      )}
    </div>
  )
}
