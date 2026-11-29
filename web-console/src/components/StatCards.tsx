import type { ComponentType, SVGProps } from 'react'
import { ArrowUp, CircleCheck, Clock, Display, PersonWorker } from '@gravity-ui/icons'
import { Card } from '@heroui/react'
import { stats } from '../data'

interface Stat {
  label: string
  value: string
  note: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  trendUp?: boolean
}

const items: Stat[] = [
  {
    label: 'Sessions today',
    value: String(stats.sessionsToday),
    note: `${stats.sessionsToday - stats.sessionsYesterday} more than yesterday`,
    icon: Display,
    trendUp: true,
  },
  {
    label: 'Fixed remotely',
    value: `${stats.fixedRemotelyPct}%`,
    note: 'Last 30 days',
    icon: CircleCheck,
  },
  {
    label: 'Average time to fix',
    value: `${stats.avgResolutionMin} min`,
    note: 'Last 30 days',
    icon: Clock,
  },
  {
    label: 'Site visits avoided',
    value: String(stats.visitsAvoidedMonth),
    note: 'This month',
    icon: PersonWorker,
  },
]

export function StatCards() {
  return (
    <section aria-label="Key numbers" className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {items.map(({ label, value, note, icon: Icon, trendUp }) => (
        <Card key={label}>
          <Card.Content className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm text-muted">{label}</span>
              <Icon aria-hidden className="size-4 shrink-0 text-muted" />
            </div>
            <span className="text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">{value}</span>
            <span className="flex items-center gap-1 text-xs text-muted">
              {trendUp && <ArrowUp aria-hidden className="size-3 text-success" />}
              {note}
            </span>
          </Card.Content>
        </Card>
      ))}
    </section>
  )
}
