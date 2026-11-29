import { useMemo, useState } from 'react'
import { Play } from '@gravity-ui/icons'
import { Button, Card, Chip, SearchField, Table, Tabs } from '@heroui/react'
import { agents, pastSessions, type Outcome } from '../data'

const outcomeChip: Record<Outcome, { label: string; color: 'success' | 'warning' | 'danger' }> = {
  resolved: { label: 'Resolved', color: 'success' },
  escalated: { label: 'Escalated', color: 'warning' },
  'field-visit': { label: 'Field visit', color: 'danger' },
}

const filters = [
  { id: 'all', label: 'All' },
  { id: 'resolved', label: 'Resolved' },
  { id: 'escalated', label: 'Escalated' },
  { id: 'field-visit', label: 'Field visit' },
]

export function RecentSessions() {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return pastSessions.filter((s) => {
      if (filter !== 'all' && s.outcome !== filter) return false
      if (!q) return true
      const agent = agents.find((a) => a.id === s.agentId)?.name ?? ''
      return [s.customer, s.device, s.ticket ?? '', agent].some((v) => v.toLowerCase().includes(q))
    })
  }, [filter, query])

  return (
    <Card>
      <Card.Header className="gap-3">
        <div>
          <Card.Title>Recent sessions</Card.Title>
          <Card.Description>Today, newest first</Card.Description>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Tabs selectedKey={filter} onSelectionChange={(key) => setFilter(String(key))}>
            <Tabs.ListContainer>
              <Tabs.List aria-label="Filter by outcome">
                {filters.map((f) => (
                  <Tabs.Tab key={f.id} id={f.id} className="whitespace-nowrap">
                    {f.label}
                    <Tabs.Indicator />
                  </Tabs.Tab>
                ))}
              </Tabs.List>
            </Tabs.ListContainer>
          </Tabs>
          <SearchField aria-label="Search sessions" value={query} onChange={setQuery} className="sm:w-64">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="Customer, ticket, engineer" />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
        </div>
      </Card.Header>
      <Card.Content>
        <Table variant="secondary">
          <Table.ScrollContainer>
            <Table.Content aria-label="Recent sessions" className="min-w-[720px]">
              <Table.Header>
                <Table.Column>Time</Table.Column>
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
                  <p className="m-0 py-6 text-center text-sm text-muted">No sessions match.</p>
                )}
              >
                {rows.map((s) => {
                  const agent = agents.find((a) => a.id === s.agentId)
                  const chip = outcomeChip[s.outcome]
                  return (
                    <Table.Row key={s.id} id={s.id}>
                      <Table.Cell className="tabular-nums text-muted">{s.time}</Table.Cell>
                      <Table.Cell>
                        <span className="block font-medium">{s.customer}</span>
                        <span className="block text-xs text-muted">{s.device}</span>
                      </Table.Cell>
                      <Table.Cell>{agent?.name}</Table.Cell>
                      <Table.Cell className="tabular-nums">{s.durationMin} min</Table.Cell>
                      <Table.Cell>
                        <Chip size="sm" variant="soft" color={chip.color}>
                          {chip.label}
                        </Chip>
                      </Table.Cell>
                      <Table.Cell className="text-muted">{s.ticket ?? '—'}</Table.Cell>
                      <Table.Cell>
                        {s.hasRecording && (
                          <Button size="sm" variant="ghost" aria-label={`Play recording of ${s.customer} session`}>
                            <Play aria-hidden className="size-3.5" />
                            Play
                          </Button>
                        )}
                      </Table.Cell>
                    </Table.Row>
                  )
                })}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      </Card.Content>
    </Card>
  )
}
