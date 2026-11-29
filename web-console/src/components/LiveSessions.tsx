import { CircleFill, Ticket } from '@gravity-ui/icons'
import { Avatar, Button, Card, Chip } from '@heroui/react'
import { agents, liveSessions } from '../data'

export function LiveSessions() {
  return (
    <Card>
      <Card.Header className="flex-row items-center justify-between gap-2">
        <div>
          <Card.Title>Live now</Card.Title>
          <Card.Description>{liveSessions.length} sessions in progress</Card.Description>
        </div>
        <Chip color="success" variant="soft" size="sm">
          <CircleFill aria-hidden className="size-2" />
          Live
        </Chip>
      </Card.Header>
      <Card.Content>
        <ul className="m-0 flex list-none flex-col divide-y divide-separator p-0">
          {liveSessions.map((s) => {
            const agent = agents.find((a) => a.id === s.agentId)
            return (
              <li key={s.id} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
                <Avatar size="sm" color="accent">
                  <Avatar.Fallback>{agent?.initials}</Avatar.Fallback>
                </Avatar>
                <div className="min-w-0 flex-1 basis-48">
                  <p className="m-0 truncate text-sm font-medium">
                    {s.customer} · {s.device}
                  </p>
                  <p className="m-0 flex flex-wrap items-center gap-x-2 text-xs text-muted">
                    <span>{agent?.name}</span>
                    <span aria-hidden>·</span>
                    <span className="font-mono">{s.deviceId}</span>
                    <span aria-hidden>·</span>
                    <span>{s.startedMinutesAgo} min</span>
                    {s.ticket && (
                      <>
                        <span aria-hidden>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Ticket aria-hidden className="size-3" />
                          {s.ticket}
                        </span>
                      </>
                    )}
                  </p>
                </div>
                <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
                  {s.recording ? (
                    <Chip color="danger" variant="soft" size="sm">
                      <CircleFill aria-hidden className="size-2" />
                      REC
                    </Chip>
                  ) : (
                    <Chip size="sm">Not recorded</Chip>
                  )}
                  <Button size="sm" variant="secondary">
                    View
                  </Button>
                </div>
              </li>
            )
          })}
        </ul>
      </Card.Content>
    </Card>
  )
}
