import { Copy } from '@gravity-ui/icons'
import { Button } from '@heroui/react'
import { AgentLoad } from '../components/AgentLoad'
import { LiveSessions } from '../components/LiveSessions'
import { PageHeader } from '../components/PageHeader'
import { RecentSessions } from '../components/RecentSessions'
import { StatCards } from '../components/StatCards'
import { quickSupportLink } from '../data'

const today = new Date().toLocaleDateString('en-IN', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export function Dashboard() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description={today}
        actions={
          <Button variant="secondary" onPress={() => navigator.clipboard?.writeText(quickSupportLink)}>
            <Copy aria-hidden className="size-4" />
            Copy QuickSupport link
          </Button>
        }
      />

      <StatCards />

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <LiveSessions />
        </div>
        <div className="lg:col-span-2">
          <AgentLoad />
        </div>
      </div>

      <RecentSessions />
    </>
  )
}
