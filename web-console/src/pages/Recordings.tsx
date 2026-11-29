import { useMemo, useState } from 'react'
import { ArrowDownToLine, Database, Play } from '@gravity-ui/icons'
import { Button, Card, Chip, Label, ProgressBar, Table } from '@heroui/react'
import { OptionSelect } from '../components/OptionSelect'
import { PageHeader } from '../components/PageHeader'
import { SearchBox } from '../components/SearchBox'
import { matches } from '../utils'
import { agents, defaultSettings, recordings, storage } from '../data'

const agentOptions = [{ id: 'all', label: 'All engineers' }, ...agents.map((a) => ({ id: a.id, label: a.name }))]

export function Recordings() {
  const [agentId, setAgentId] = useState('all')
  const [query, setQuery] = useState('')

  const rows = useMemo(
    () =>
      recordings.filter((r) => {
        if (agentId !== 'all' && r.agentId !== agentId) return false
        const agent = agents.find((a) => a.id === r.agentId)?.name
        return matches(query, [r.customer, r.ticket, agent, r.sessionId])
      }),
    [agentId, query],
  )

  const expiringSoon = recordings.filter((r) => r.daysLeft <= 7).length

  return (
    <>
      <PageHeader
        title="Recordings"
        description={`Session videos are kept for ${defaultSettings.retentionDays} days, then deleted automatically`}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <Card.Content className="flex items-center gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-soft-foreground">
              <Database aria-hidden className="size-5" />
            </span>
            <ProgressBar
              className="min-w-0 flex-1"
              value={storage.usedGb}
              maxValue={storage.limitGb}
              valueLabel={`${storage.usedGb} of ${storage.limitGb} GB`}
            >
              <div className="flex items-center justify-between gap-2">
                <Label>Cloud storage</Label>
                <ProgressBar.Output className="text-sm text-muted tabular-nums" />
              </div>
              <ProgressBar.Track>
                <ProgressBar.Fill />
              </ProgressBar.Track>
            </ProgressBar>
          </Card.Content>
        </Card>
        <Card>
          <Card.Content className="flex h-full flex-col justify-center gap-1">
            <span className="text-sm text-muted">Expiring within 7 days</span>
            <span className="text-2xl font-semibold tabular-nums">{expiringSoon}</span>
          </Card.Content>
        </Card>
      </div>

      <Card>
        <Card.Header className="gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Card.Title>All recordings</Card.Title>
            <Card.Description>{rows.length} videos</Card.Description>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <OptionSelect
              label="Engineer"
              hideLabel
              className="sm:w-48"
              options={agentOptions}
              value={agentId}
              onChange={setAgentId}
            />
            <SearchBox label="Search recordings" placeholder="Customer, ticket, session" value={query} onChange={setQuery} />
          </div>
        </Card.Header>
        <Card.Content>
          <Table variant="secondary">
            <Table.ScrollContainer>
              <Table.Content aria-label="Recordings" className="min-w-[820px]">
                <Table.Header>
                  <Table.Column>Recorded</Table.Column>
                  <Table.Column isRowHeader>Customer</Table.Column>
                  <Table.Column>Engineer</Table.Column>
                  <Table.Column>Length</Table.Column>
                  <Table.Column>Size</Table.Column>
                  <Table.Column>Deleted in</Table.Column>
                  <Table.Column>
                    <span className="sr-only">Actions</span>
                  </Table.Column>
                </Table.Header>
                <Table.Body
                  renderEmptyState={() => (
                    <p className="m-0 py-6 text-center text-sm text-muted">No recordings match.</p>
                  )}
                >
                  {rows.map((r) => (
                    <Table.Row key={r.id} id={r.id}>
                      <Table.Cell className="tabular-nums text-muted">{r.date}</Table.Cell>
                      <Table.Cell>
                        <span className="block font-medium">{r.customer}</span>
                        <span className="block text-xs text-muted">
                          {r.sessionId}
                          {r.ticket && ` · ${r.ticket}`}
                        </span>
                      </Table.Cell>
                      <Table.Cell>{agents.find((a) => a.id === r.agentId)?.name}</Table.Cell>
                      <Table.Cell className="tabular-nums">{r.durationMin} min</Table.Cell>
                      <Table.Cell className="tabular-nums">{r.sizeMb} MB</Table.Cell>
                      <Table.Cell>
                        {r.daysLeft <= 7 ? (
                          <Chip size="sm" variant="soft" color="warning">
                            {r.daysLeft} days
                          </Chip>
                        ) : (
                          <span className="tabular-nums text-muted">{r.daysLeft} days</span>
                        )}
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex justify-end gap-1">
                          <Button size="sm" variant="ghost" aria-label={`Play recording ${r.id}`}>
                            <Play aria-hidden className="size-3.5" />
                            Play
                          </Button>
                          <Button size="sm" variant="ghost" isIconOnly aria-label={`Download recording ${r.id}`}>
                            <ArrowDownToLine aria-hidden className="size-4" />
                          </Button>
                        </div>
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Content>
            </Table.ScrollContainer>
          </Table>
        </Card.Content>
      </Card>
    </>
  )
}
