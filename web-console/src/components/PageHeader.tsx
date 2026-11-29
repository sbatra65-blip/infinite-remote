import type { ReactNode } from 'react'
import { Avatar, Chip } from '@heroui/react'

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string
  description: string
  actions?: ReactNode
}) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-4">
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="m-0 text-2xl font-semibold tracking-tight">{title}</h1>
          <Chip size="sm">Sample data</Chip>
        </div>
        <p className="m-0 text-sm text-muted">{description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {actions}
        <Avatar size="sm" color="accent">
          <Avatar.Fallback>SB</Avatar.Fallback>
        </Avatar>
      </div>
    </header>
  )
}
