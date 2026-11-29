import { useState, type ReactNode } from 'react'
import { Button, Card, Description, Input, Label, Switch, TextField } from '@heroui/react'
import { OptionSelect } from '../components/OptionSelect'
import { PageHeader } from '../components/PageHeader'
import { defaultSettings } from '../data'

type SettingsState = typeof defaultSettings
type ToggleKey = {
  [K in keyof SettingsState]: SettingsState[K] extends boolean ? K : never
}[keyof SettingsState]

const sessionToggles: { key: ToggleKey; label: string; hint: string }[] = [
  { key: 'autoReconnect', label: 'Auto-reconnect', hint: 'Resume after network drops and restarts, no new password' },
  { key: 'backgroundService', label: 'Run as a background service', hint: 'Sessions survive logout, admin prompts and reboot' },
  { key: 'recordAll', label: 'Record every support session', hint: 'Saved to cloud storage and linked to the ticket' },
  { key: 'notifyCustomer', label: 'Tell the customer about recording', hint: 'Shown in the consent prompt and as REC on screen' },
]

const securityToggles: { key: ToggleKey; label: string; hint: string }[] = [
  { key: 'askBeforeConnect', label: 'Always ask the customer first', hint: 'Show the accept or decline prompt' },
  { key: 'oneTimePassword', label: 'New password after each session', hint: 'Old QuickSupport passwords stop working' },
  { key: 'twoFactorForAgents', label: 'Require two-step login for agents', hint: 'Code from an authenticator app' },
  { key: 'trustedIdsOnly', label: 'Only allow trusted IDs', hint: 'Block connections from IDs not in your device list' },
]

const idleOptions = [
  { id: 'never', label: 'Never' },
  { id: '30', label: '30 minutes' },
  { id: '120', label: '2 hours' },
  { id: '480', label: '8 hours' },
]

const retentionOptions = [
  { id: '30', label: '30 days' },
  { id: '90', label: '90 days' },
  { id: '365', label: '1 year' },
]

function Section({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <Card>
      <Card.Header>
        <Card.Title>{title}</Card.Title>
        <Card.Description>{description}</Card.Description>
      </Card.Header>
      <Card.Content className="flex flex-col gap-5">{children}</Card.Content>
    </Card>
  )
}

export function Settings() {
  const [settings, setSettings] = useState<SettingsState>(defaultSettings)
  const [saved, setSaved] = useState(true)

  const update = <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
    setSettings((s) => ({ ...s, [key]: value }))
    setSaved(false)
  }

  const toggles = (items: typeof sessionToggles) =>
    items.map((t) => (
      <Switch
        key={t.key}
        className="w-full flex-row items-start justify-between gap-4"
        isSelected={settings[t.key]}
        onChange={(v) => update(t.key, v)}
      >
        <Switch.Content className="min-w-0 flex-col items-start gap-0.5">
          <Label>{t.label}</Label>
          <Description>{t.hint}</Description>
        </Switch.Content>
        <Switch.Control className="mt-0.5 shrink-0">
          <Switch.Thumb />
        </Switch.Control>
      </Switch>
    ))

  return (
    <>
      <PageHeader
        title="Settings"
        description="Applies to every Infinite Remote and QuickSupport app on your server"
        actions={
          <Button isDisabled={saved} onPress={() => setSaved(true)}>
            {saved ? 'Saved' : 'Save changes'}
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="Long sessions & recording" description="How sessions stay up and what gets recorded">
          {toggles(sessionToggles)}
          <div className="grid gap-4 sm:grid-cols-2">
            <OptionSelect
              label="End idle sessions after"
              options={idleOptions}
              value={settings.idleTimeout}
              onChange={(v) => update('idleTimeout', v)}
            />
            <OptionSelect
              label="Keep recordings for"
              options={retentionOptions}
              value={settings.retentionDays}
              onChange={(v) => update('retentionDays', v)}
            />
          </div>
        </Section>

        <Section title="Security" description="Who can connect and how they sign in">
          {toggles(securityToggles)}
        </Section>

        <Section title="Server" description="Your own ID and relay server. Leave empty to use the public test servers.">
          <TextField value={settings.idServer} onChange={(v) => update('idServer', v)}>
            <Label>ID server</Label>
            <Input placeholder="id.infinitesolutions.co.in" className="font-mono" />
          </TextField>
          <TextField value={settings.relayServer} onChange={(v) => update('relayServer', v)}>
            <Label>Relay server</Label>
            <Input placeholder="relay.infinitesolutions.co.in" className="font-mono" />
            <Description>Changing servers needs a new app build so customers never type them.</Description>
          </TextField>
        </Section>
      </div>
    </>
  )
}
