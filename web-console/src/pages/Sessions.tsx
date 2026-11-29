import { useMemo, useState } from 'react'
import { ArrowDownToSquare, Play } from '@gravity-ui/icons'
import { Button, Card, Chip, Table, Tabs } from '@heroui/react'
import { OptionSelect } from '../components/OptionSelect'
import { PageHeader } from '../components/PageHeader'
import { SearchBox } from '../components/SearchBox'
import { matches } from '../utils'
import { agents, sessionHistory, type Outcome } from '../data'

const pageSize = 10

const outcomeChip: Record<Outcome, { label: string; color: 'success' | 'warning' | 'danger' }> = {
  resolved: { label: 'Resolved', color: 'success' },
  escalated: { label: 'Escalated', color: 'warning' },
  'field-visit': { label: 'Field visit', color: 'danger' },
}

const outcomeTabs = [
  { id: 'all', label: 'All' },
  { id: 'resolved', label: 'Resolved' },
  { id: 'escalated', label: 'Escalated' },
  { id: 'field-visit', label: 'Field visit' },
]

const agentOptions = [{ id: 'all', label: 'All engineers' }, ...agents.map((a) => ({ id: a.id, label: a.name }))]

export function Sessions() {
  const [outcome, setOutcome] = useState('all')
  const [agentId, setAgentId] = useState('all')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(0)

  const rows = useMemo(
    () =>
      sessionHistory.filter((s) => {
        if (outcome !== 'all' && s.outcome !== outcome) return false
        if (agentId !== 'all' && s.agentId !== agentId) return false
        const agent = agents.find((a) => a.id === s.agentId)?.name
        return matches(query, [s.customer, s.device, s.ticket, agent, s.id])
      }),
    [outcome, agentId, query],
  )

  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize))
  const current = Math.min(page, pageCount - 1)
  const visible = rows.slice(current * pageSize, current * pageSize + pageSize)
  const resolved = rows.filter((s) => s.outcome === 'resolved').length

  const resetPage = <T,>(set: (v: T) => void) => (v: T) => {
    set(v)
    setPage(0)
  }

  return (
    <>
      <PageHeader
        title="Sessions"
        description="Every support session, with outcome, ticket and recording"
        actions={
          <Button variant="secondary">
            <ArrowDownToSquare aria-hidden className="size-4" />
            Export CSV
          </Button>
        }
      />

      <Card>
        <Card.Header className="gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <Tabs selectedKey={outcome} onSelectionChange={(k) => resetPage(setOutcome)(String(k))}>
              <Tabs.ListContainer>
                <Tabs.List aria-label="Filter by outcome">
                  {outcomeTabs.map((t) => (
                    <Tabs.Tab key={t.id} id={t.id} className="whitespace-nowrap">
                      {t.label}
                      <Tabs.Indicator />
                    </Tabs.Tab>
                  ))}
                </Tabs.List>
              </Tabs.ListContainer>
            </Tabs>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <OptionSelect
                label="Engineer"
                hideLabel
                className="sm:w-48"
                options={agentOptions}
                value={agentId}
                onChange={resetPage(setAgentId)}
              />
              <SearchBox
                label="Search sessions"
                placeholder="Customer, ticket, device"
                value={query}
                onChange={resetPage(setQuery)}
              />
            </div>
          </div>
          <p className="m-0 text-sm text-muted">
            {rows.length} sessions · {rows.length ? Math.round((resolved / rows.length) * 100) : 0}% resolved remotely
          </p>
        </Card.Header>
        <Card.Content className="flex flex-col gap-4">
          <Table variant="secondary">
            <Table.ScrollContainer>
              <Table.Content aria-label="Session history" className="min-w-[820px]">
                <Table.Header>
                  <Table.Column>When</Table.Column>
                  <Table.Column isRowHeader>Customer</Table.Column>
                  <Table.Column>Engineer</Table.Column>
                  <Table.Column>Duration</Table.Column>
                  <Table.Column>Outcome</Table.Column>
                  <Table.Column>Ticket</Table.Column>
                  <Table.Column>
                    <span className="sr-only">Recording</span>
                  </Table.Column>
                </Table.Header>
                <Table.Body
                  renderEmptyState={() => (
                    <p className="m-0 py-6 text-center text-sm text-muted">No sessions match these filters.</p>
                  )}
                >
                  {visible.map((s) => {
                    const chip = outcomeChip[s.outcome]
                    return (
                      <Table.Row key={s.id} id={s.id}>
                        <Table.Cell>
                          <span className="block tabular-nums">{s.time}</span>
                          <span className="block text-xs text-muted">{s.day}</span>
                        </Table.Cell>
                        <Table.Cell>
                          <span className="block font-medium">{s.customer}</span>
                          <span className="block text-xs text-muted">{s.device}</span>
                        </Table.Cell>
                        <Table.Cell>{agents.find((a) => a.id === s.agentId)?.name}</Table.Cell>
                        <Table.Cell className="tabular-nums">{s.durationMin} min</Table.Cell>
                        <Table.Cell>
                          <Chip size="sm" variant="soft" color={chip.color}>
                            {chip.label}
                          </Chip>
                        </Table.Cell>
                        <Table.Cell className="text-muted">{s.ticket ?? '—'}</Table.Cell>
                        <Table.Cell>
                          {s.hasRecording ? (
                            <Button size="sm" variant="ghost" aria-label={`Play recording of ${s.customer} session ${s.id}`}>
                              <Play aria-hidden className="size-3.5" />
                              Play
                            </Button>
                          ) : (
                            <span className="text-xs text-muted">No recording</span>
                          )}
                        </Table.Cell>
                      </Table.Row>
                    )
                  })}
                </Table.Body>
              </Table.Content>
            </Table.ScrollContainer>
          </Table>

          {rows.length > pageSize && (
            <nav aria-label="Pages" className="flex items-center justify-between gap-3 text-sm text-muted">
              <span className="tabular-nums">
                {current * pageSize + 1}–{Math.min(rows.length, (current + 1) * pageSize)} of {rows.length}
              </span>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" isDisabled={current === 0} onPress={() => setPage(current - 1)}>
                  Previous
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  isDisabled={current >= pageCount - 1}
                  onPress={() => setPage(current + 1)}
                >
                  Next
                </Button>
              </div>
            </nav>
          )}
        </Card.Content>
      </Card>
    </>
  )
}
