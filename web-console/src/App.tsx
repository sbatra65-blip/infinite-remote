import type { JSX } from 'react'
import { Sidebar } from './components/Sidebar'
import { Agents } from './pages/Agents'
import { Dashboard } from './pages/Dashboard'
import { Devices } from './pages/Devices'
import { Recordings } from './pages/Recordings'
import { Sessions } from './pages/Sessions'
import { Settings } from './pages/Settings'
import { usePage, type Page } from './router'

const views: Record<Page, () => JSX.Element> = {
  dashboard: Dashboard,
  sessions: Sessions,
  devices: Devices,
  recordings: Recordings,
  agents: Agents,
  settings: Settings,
}

function App() {
  const page = usePage()
  const View = views[page]

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground lg:flex-row">
      <Sidebar active={page} />

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6">
          <View />
        </div>
      </main>
    </div>
  )
}

export default App
