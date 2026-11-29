import { useMemo, useState } from 'react'
import { CircleFill, Copy, Display, Lock, Printer } from '@gravity-ui/icons'
import { Button, Card, Chip, Tabs } from '@heroui/react'
import { PageHeader } from '../components/PageHeader'
import { SearchBox } from '../components/SearchBox'
import { matches } from '../utils'
import { devices, quickSupportLink } from '../data'

const filterTabs = [
  { id: 'all', label: 'All' },
  { id: 'online', label: 'Online' },
  { id: 'unattended', label: 'Unattended' },
]

export function Devices() {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  const rows = useMemo(
    () =>
      devices.filter((d) => {
        if (filter === 'online' && !d.online) return false
        if (filter === 'unattended' && !d.unattended) return false
        return matches(query, [d.name, d.customer, d.id, d.printers, d.os])
      }),
    [filter, query],
  )

  const onlineCount = devices.filter((d) => d.online).length
  const unattendedCount = devices.filter((d) => d.unattended).length

  return (
    <>
      <PageHeader
        title="Devices"
        description={`${devices.length} customer devices · ${onlineCount} online · ${unattendedCount} with unattended access`}
        actions={
          <Button variant="secondary" onPress={() => navigator.clipboard?.writeText(quickSupportLink)}>
            <Copy aria-hidden className="size-4" />
            Copy QuickSupport link
          </Button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs selectedKey={filter} onSelectionChange={(k) => setFilter(String(k))}>
          <Tabs.ListContainer>
            <Tabs.List aria-label="Filter devices">
              {filterTabs.map((t) => (
                <Tabs.Tab key={t.id} id={t.id} className="whitespace-nowrap">
                  {t.label}
                  <Tabs.Indicator />
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs.ListContainer>
        </Tabs>
        <SearchBox label="Search devices" placeholder="Customer, ID, printer" value={query} onChange={setQuery} />
      </div>

      {rows.length === 0 ? (
        <Card>
          <Card.Content>
            <p className="m-0 py-6 text-center text-sm text-muted">No devices match.</p>
          </Card.Content>
        </Card>
      ) : (
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((d) => (
            <li key={d.id}>
              <Card className="h-full">
                <Card.Header className="flex-row items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Card.Title className="truncate">{d.name}</Card.Title>
                    <Card.Description className="truncate">{d.customer}</Card.Description>
                  </div>
                  <Chip size="sm" variant="soft" color={d.online ? 'success' : 'default'}>
                    <CircleFill aria-hidden className="size-2" />
                    {d.online ? 'Online' : 'Offline'}
                  </Chip>
                </Card.Header>
                <Card.Content className="flex flex-col gap-2 text-sm">
                  <p className="m-0 font-mono text-base tracking-wide">{d.id}</p>
                  <p className="m-0 flex items-center gap-2 text-muted">
                    <Display aria-hidden className="size-4 shrink-0" />
                    {d.os}
                  </p>
                  <p className="m-0 flex items-center gap-2 text-muted">
                    <Printer aria-hidden className="size-4 shrink-0" />
                    {d.printers}
                  </p>
                  <p className="m-0 text-xs text-muted">Last session: {d.lastSession}</p>
                </Card.Content>
                <Card.Footer className="mt-auto flex items-center justify-between gap-2">
                  {d.unattended ? (
                    <Chip size="sm" variant="soft" color="accent">
                      <Lock aria-hidden className="size-3" />
                      Unattended
                    </Chip>
                  ) : (
                    <span className="text-xs text-muted">Customer must accept</span>
                  )}
                  <Button size="sm" isDisabled={!d.online} aria-label={`Connect to ${d.customer} ${d.name}`}>
                    Connect
                  </Button>
                </Card.Footer>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
