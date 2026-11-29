import { useState } from 'react'
import { Plus, ShieldCheck } from '@gravity-ui/icons'
import { Avatar, Button, Card, Chip, Description, Input, Label, Modal, Table, TextField } from '@heroui/react'
import { OptionSelect } from '../components/OptionSelect'
import { PageHeader } from '../components/PageHeader'
import { agentProfiles, agents, type Role } from '../data'

const roleLabel: Record<Role, string> = { admin: 'Admin', engineer: 'Engineer', viewer: 'Viewer' }
const roleOptions = (Object.keys(roleLabel) as Role[]).map((id) => ({ id, label: roleLabel[id] }))

function InviteEngineer() {
  const [isOpen, setIsOpen] = useState(false)
  const [role, setRole] = useState<string>('engineer')

  return (
    <>
      <Button onPress={() => setIsOpen(true)}>
        <Plus aria-hidden className="size-4" />
        Invite engineer
      </Button>
      <Modal>
        <Modal.Backdrop isOpen={isOpen} onOpenChange={setIsOpen}>
          <Modal.Container>
            <Modal.Dialog className="sm:max-w-md">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Heading>Invite an engineer</Modal.Heading>
              </Modal.Header>
              <Modal.Body className="flex flex-col gap-4">
                <TextField name="name" isRequired>
                  <Label>Full name</Label>
                  <Input placeholder="e.g. Rahul Mehta" />
                </TextField>
                <TextField name="email" type="email" isRequired>
                  <Label>Work email</Label>
                  <Input placeholder="name@infinitesolutions.co.in" />
                  <Description>They get an email to set a password and turn on two-step login.</Description>
                </TextField>
                <OptionSelect label="Role" options={roleOptions} value={role} onChange={setRole} />
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onPress={() => setIsOpen(false)}>
                  Cancel
                </Button>
                <Button onPress={() => setIsOpen(false)}>Send invite</Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  )
}

export function Agents() {
  const withoutTwoFactor = agentProfiles.filter((p) => !p.twoFactor).length

  return (
    <>
      <PageHeader
        title="Agents"
        description={`${agents.length} people can start support sessions`}
        actions={<InviteEngineer />}
      />

      {withoutTwoFactor > 0 && (
        <Card className="bg-warning-soft">
          <Card.Content className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-warning-soft-foreground">
              <ShieldCheck aria-hidden className="size-4 shrink-0" />
              {withoutTwoFactor} engineer has not turned on two-step login.
            </span>
            <Button size="sm" variant="secondary">
              Send reminder
            </Button>
          </Card.Content>
        </Card>
      )}

      <Card>
        <Card.Content>
          <Table variant="secondary">
            <Table.ScrollContainer>
              <Table.Content aria-label="Agents" className="min-w-[760px]">
                <Table.Header>
                  <Table.Column isRowHeader>Name</Table.Column>
                  <Table.Column>Role</Table.Column>
                  <Table.Column>Two-step login</Table.Column>
                  <Table.Column>Sessions this month</Table.Column>
                  <Table.Column>Average fix</Table.Column>
                  <Table.Column>Last active</Table.Column>
                  <Table.Column>
                    <span className="sr-only">Actions</span>
                  </Table.Column>
                </Table.Header>
                <Table.Body>
                  {agentProfiles.map((p) => {
                    const agent = agents.find((a) => a.id === p.agentId)
                    return (
                      <Table.Row key={p.agentId} id={p.agentId}>
                        <Table.Cell>
                          <span className="flex items-center gap-3">
                            <Avatar size="sm" color={agent?.online ? 'accent' : 'default'}>
                              <Avatar.Fallback>{agent?.initials}</Avatar.Fallback>
                            </Avatar>
                            <span className="min-w-0">
                              <span className="block font-medium">{agent?.name}</span>
                              <span className="block truncate text-xs text-muted">{p.email}</span>
                            </span>
                          </span>
                        </Table.Cell>
                        <Table.Cell>
                          <Chip size="sm" variant="soft" color={p.role === 'admin' ? 'accent' : 'default'}>
                            {roleLabel[p.role]}
                          </Chip>
                        </Table.Cell>
                        <Table.Cell>
                          <Chip size="sm" variant="soft" color={p.twoFactor ? 'success' : 'warning'}>
                            {p.twoFactor ? 'On' : 'Off'}
                          </Chip>
                        </Table.Cell>
                        <Table.Cell className="tabular-nums">{p.sessionsMonth}</Table.Cell>
                        <Table.Cell className="tabular-nums">{p.avgFixMin} min</Table.Cell>
                        <Table.Cell className="text-muted">{p.lastActive}</Table.Cell>
                        <Table.Cell>
                          <Button size="sm" variant="ghost" aria-label={`Edit ${agent?.name}`}>
                            Edit
                          </Button>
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
    </>
  )
}
