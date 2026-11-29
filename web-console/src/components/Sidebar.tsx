import type { ComponentType, SVGProps } from 'react'
import { ChartColumn, Display, Gear, House, Persons, Video } from '@gravity-ui/icons'
import type { Page } from '../router'

interface NavItem {
  page: Page
  label: string
  href: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

const navItems: NavItem[] = [
  { page: 'dashboard', label: 'Dashboard', href: '#dashboard', icon: House },
  { page: 'sessions', label: 'Sessions', href: '#sessions', icon: ChartColumn },
  { page: 'devices', label: 'Devices', href: '#devices', icon: Display },
  { page: 'recordings', label: 'Recordings', href: '#recordings', icon: Video },
  { page: 'agents', label: 'Agents', href: '#agents', icon: Persons },
  { page: 'settings', label: 'Settings', href: '#settings', icon: Gear },
]

export function Sidebar({ active }: { active: Page }) {
  return (
    <aside className="flex w-full shrink-0 flex-col gap-4 border-b border-separator bg-surface px-4 py-3 lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:border-r lg:border-b-0 lg:py-6">
      <a href="#dashboard" className="flex items-center gap-3 px-2 no-underline">
        <img src="/logo.png" alt="Infinite Solutions" className="h-10 w-auto" />
        <span className="flex flex-col leading-tight">
          <span className="font-semibold text-foreground">Infinite Remote</span>
          <span className="text-xs text-muted">Support console</span>
        </span>
      </a>

      <nav aria-label="Main" className="-mx-1 overflow-x-auto lg:mx-0 lg:overflow-visible">
        <ul className="flex gap-1 px-1 lg:flex-col lg:px-0">
          {navItems.map(({ page, label, href, icon: Icon }) => {
            const isActive = page === active
            return (
              <li key={label}>
                <a
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  className={[
                    'flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm whitespace-nowrap no-underline transition-colors',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
                    isActive
                      ? 'bg-accent-soft font-medium text-accent-soft-foreground'
                      : 'text-muted hover:bg-default-hover hover:text-foreground',
                  ].join(' ')}
                >
                  <Icon aria-hidden className="size-4" />
                  {label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="mt-auto hidden rounded-xl bg-surface-secondary p-3 text-xs text-muted lg:block">
        <p className="m-0 flex items-center gap-2 font-medium text-foreground">
          <span aria-hidden className="size-2 rounded-full bg-success" />
          Server online
        </p>
        <p className="m-0 mt-1">Public test servers</p>
      </div>
    </aside>
  )
}
