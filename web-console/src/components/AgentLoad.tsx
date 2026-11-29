import { Avatar, Card, Label, ProgressBar } from '@heroui/react'
import { agents, dailyTarget } from '../data'

export function AgentLoad() {
  return (
    <Card>
      <Card.Header>
        <Card.Title>Engineers today</Card.Title>
        <Card.Description>Sessions against a daily target of {dailyTarget}</Card.Description>
      </Card.Header>
      <Card.Content className="flex flex-col gap-4">
        {agents.map((a) => (
          <div key={a.id} className="flex items-center gap-3">
            <Avatar size="sm" color={a.online ? 'accent' : 'default'}>
              <Avatar.Fallback>{a.initials}</Avatar.Fallback>
            </Avatar>
            <ProgressBar
              className="min-w-0 flex-1"
              size="sm"
              value={a.sessionsToday}
              maxValue={dailyTarget}
              valueLabel={`${a.sessionsToday} of ${dailyTarget}`}
            >
              <div className="flex items-center justify-between gap-2">
                <Label className="truncate text-sm">
                  {a.name}
                  {!a.online && <span className="text-muted"> · offline</span>}
                </Label>
                <ProgressBar.Output className="text-xs text-muted tabular-nums" />
              </div>
              <ProgressBar.Track>
                <ProgressBar.Fill />
              </ProgressBar.Track>
            </ProgressBar>
          </div>
        ))}
      </Card.Content>
    </Card>
  )
}
