// Sample data until the console is wired to the Infinite Remote server API.

export type Outcome = 'resolved' | 'escalated' | 'field-visit'

export interface Agent {
  id: string
  name: string
  initials: string
  sessionsToday: number
  online: boolean
}

export interface LiveSession {
  id: string
  agentId: string
  customer: string
  device: string
  deviceId: string
  startedMinutesAgo: number
  recording: boolean
  ticket?: string
}

export interface PastSession {
  id: string
  time: string
  agentId: string
  customer: string
  device: string
  durationMin: number
  outcome: Outcome
  ticket?: string
  hasRecording: boolean
}

export const agents: Agent[] = [
  { id: 'ravi', name: 'Ravi Kumar', initials: 'RK', sessionsToday: 7, online: true },
  { id: 'neha', name: 'Neha Sharma', initials: 'NS', sessionsToday: 5, online: true },
  { id: 'amit', name: 'Amit Verma', initials: 'AV', sessionsToday: 4, online: true },
  { id: 'pooja', name: 'Pooja Singh', initials: 'PS', sessionsToday: 2, online: false },
]

export const dailyTarget = 8

export const liveSessions: LiveSession[] = [
  {
    id: 'L-1042',
    agentId: 'ravi',
    customer: 'Sharma Logistics',
    device: 'Dispatch PC',
    deviceId: '315 708 264',
    startedMinutesAgo: 14,
    recording: true,
    ticket: 'RMA-24817',
  },
  {
    id: 'L-1043',
    agentId: 'neha',
    customer: 'Metro Pharma',
    device: 'Label station 2',
    deviceId: '627 104 881',
    startedMinutesAgo: 6,
    recording: true,
    ticket: 'RMA-24821',
  },
  {
    id: 'L-1044',
    agentId: 'amit',
    customer: 'Kapoor Textiles',
    device: 'Warehouse BarTender PC',
    deviceId: '558 230 017',
    startedMinutesAgo: 2,
    recording: false,
  },
]

export const pastSessions: PastSession[] = [
  { id: 'S-2291', time: '13:42', agentId: 'ravi', customer: 'Gupta Foods', device: 'Packing line PC', durationMin: 11, outcome: 'resolved', ticket: 'RMA-24809', hasRecording: true },
  { id: 'S-2290', time: '13:05', agentId: 'neha', customer: 'Delhi Auto Parts', device: 'Stores desktop', durationMin: 23, outcome: 'escalated', ticket: 'RMA-24812', hasRecording: true },
  { id: 'S-2289', time: '12:30', agentId: 'amit', customer: 'Metro Pharma', device: 'Label station 1', durationMin: 8, outcome: 'resolved', hasRecording: true },
  { id: 'S-2288', time: '11:58', agentId: 'ravi', customer: 'Sun Retail', device: 'Billing counter 3', durationMin: 17, outcome: 'field-visit', ticket: 'RMA-24806', hasRecording: true },
  { id: 'S-2287', time: '11:20', agentId: 'pooja', customer: 'Sharma Logistics', device: 'Dispatch PC', durationMin: 9, outcome: 'resolved', hasRecording: false },
  { id: 'S-2286', time: '10:47', agentId: 'neha', customer: 'Kapoor Textiles', device: 'Office laptop', durationMin: 14, outcome: 'resolved', ticket: 'RMA-24799', hasRecording: true },
  { id: 'S-2285', time: '10:12', agentId: 'ravi', customer: 'Green Valley Dairy', device: 'Dispatch PC', durationMin: 26, outcome: 'resolved', hasRecording: true },
  { id: 'S-2284', time: '09:35', agentId: 'amit', customer: 'Gupta Foods', device: 'QA lab PC', durationMin: 12, outcome: 'escalated', ticket: 'RMA-24795', hasRecording: true },
]

export const stats = {
  sessionsToday: 18,
  sessionsYesterday: 14,
  fixedRemotelyPct: 83,
  avgResolutionMin: 14,
  visitsAvoidedMonth: 37,
}

export const quickSupportLink = 'https://infinitesolutions.co.in/support'

export type Role = 'admin' | 'engineer' | 'viewer'

export interface AgentProfile {
  agentId: string
  email: string
  role: Role
  twoFactor: boolean
  sessionsMonth: number
  avgFixMin: number
  lastActive: string
}

export const agentProfiles: AgentProfile[] = [
  { agentId: 'ravi', email: 'ravi@infinitesolutions.co.in', role: 'engineer', twoFactor: true, sessionsMonth: 142, avgFixMin: 12, lastActive: 'Now' },
  { agentId: 'neha', email: 'neha@infinitesolutions.co.in', role: 'engineer', twoFactor: true, sessionsMonth: 118, avgFixMin: 15, lastActive: 'Now' },
  { agentId: 'amit', email: 'amit@infinitesolutions.co.in', role: 'engineer', twoFactor: false, sessionsMonth: 96, avgFixMin: 16, lastActive: 'Now' },
  { agentId: 'pooja', email: 'pooja@infinitesolutions.co.in', role: 'viewer', twoFactor: true, sessionsMonth: 41, avgFixMin: 13, lastActive: '2 h ago' },
]

export type DeviceOs = 'Windows 11' | 'Windows 10' | 'macOS 15' | 'Android 14'

export interface Device {
  id: string
  name: string
  customer: string
  os: DeviceOs
  online: boolean
  unattended: boolean
  lastSession: string
  printers: string
}

export const devices: Device[] = [
  { id: '315 708 264', name: 'Dispatch PC', customer: 'Sharma Logistics', os: 'Windows 11', online: true, unattended: true, lastSession: 'Today, 14:20', printers: 'TSC TE244' },
  { id: '627 104 881', name: 'Label station 2', customer: 'Metro Pharma', os: 'Windows 10', online: true, unattended: true, lastSession: 'Today, 14:28', printers: 'Printronix T6000' },
  { id: '558 230 017', name: 'Warehouse BarTender PC', customer: 'Kapoor Textiles', os: 'Windows 11', online: true, unattended: false, lastSession: 'Today, 14:32', printers: 'TSC MH241' },
  { id: '412 990 375', name: 'Packing line PC', customer: 'Gupta Foods', os: 'Windows 10', online: false, unattended: true, lastSession: 'Today, 13:42', printers: 'Honeywell PC42t' },
  { id: '730 551 902', name: 'Stores desktop', customer: 'Delhi Auto Parts', os: 'Windows 11', online: true, unattended: false, lastSession: 'Today, 13:05', printers: 'TSC TTP-244 Pro' },
  { id: '289 664 118', name: 'Billing counter 3', customer: 'Sun Retail', os: 'Windows 10', online: false, unattended: false, lastSession: 'Today, 11:58', printers: 'TSC DA210' },
  { id: '904 117 563', name: 'QA lab PC', customer: 'Gupta Foods', os: 'Windows 11', online: true, unattended: true, lastSession: 'Today, 09:35', printers: 'Honeywell PM45' },
  { id: '661 308 249', name: 'Design Mac', customer: 'Kapoor Textiles', os: 'macOS 15', online: false, unattended: false, lastSession: '24 Nov', printers: 'TSC TE310' },
  { id: '183 425 770', name: 'Dispatch PC', customer: 'Green Valley Dairy', os: 'Windows 10', online: true, unattended: true, lastSession: 'Today, 10:12', printers: 'TSC TE244' },
  { id: '527 803 616', name: 'Field tablet', customer: 'Sharma Logistics', os: 'Android 14', online: false, unattended: false, lastSession: '21 Nov', printers: 'TSC Alpha-3R' },
]

export interface Recording {
  id: string
  sessionId: string
  date: string
  customer: string
  agentId: string
  durationMin: number
  sizeMb: number
  ticket?: string
  daysLeft: number
}

export const recordings: Recording[] = [
  { id: 'R-881', sessionId: 'S-2291', date: 'Today, 13:42', customer: 'Gupta Foods', agentId: 'ravi', durationMin: 11, sizeMb: 38, ticket: 'RMA-24809', daysLeft: 90 },
  { id: 'R-880', sessionId: 'S-2290', date: 'Today, 13:05', customer: 'Delhi Auto Parts', agentId: 'neha', durationMin: 23, sizeMb: 81, ticket: 'RMA-24812', daysLeft: 90 },
  { id: 'R-879', sessionId: 'S-2289', date: 'Today, 12:30', customer: 'Metro Pharma', agentId: 'amit', durationMin: 8, sizeMb: 27, daysLeft: 90 },
  { id: 'R-878', sessionId: 'S-2288', date: 'Today, 11:58', customer: 'Sun Retail', agentId: 'ravi', durationMin: 17, sizeMb: 59, ticket: 'RMA-24806', daysLeft: 90 },
  { id: 'R-877', sessionId: 'S-2286', date: 'Today, 10:47', customer: 'Kapoor Textiles', agentId: 'neha', durationMin: 14, sizeMb: 46, ticket: 'RMA-24799', daysLeft: 90 },
  { id: 'R-876', sessionId: 'S-2285', date: 'Today, 10:12', customer: 'Green Valley Dairy', agentId: 'ravi', durationMin: 26, sizeMb: 92, daysLeft: 90 },
  { id: 'R-862', sessionId: 'S-2261', date: '27 Nov, 16:03', customer: 'Sharma Logistics', agentId: 'amit', durationMin: 19, sizeMb: 64, ticket: 'RMA-24771', daysLeft: 88 },
  { id: 'R-841', sessionId: 'S-2230', date: '25 Nov, 11:40', customer: 'Metro Pharma', agentId: 'neha', durationMin: 31, sizeMb: 108, ticket: 'RMA-24740', daysLeft: 86 },
  { id: 'R-702', sessionId: 'S-2011', date: '5 Sep, 15:22', customer: 'Sun Retail', agentId: 'pooja', durationMin: 12, sizeMb: 41, daysLeft: 5 },
]

export const storage = { usedGb: 38.6, limitGb: 100 }

const historyCustomers = [
  ['Sharma Logistics', 'Dispatch PC'],
  ['Metro Pharma', 'Label station 1'],
  ['Gupta Foods', 'Packing line PC'],
  ['Kapoor Textiles', 'Warehouse BarTender PC'],
  ['Sun Retail', 'Billing counter 3'],
  ['Delhi Auto Parts', 'Stores desktop'],
  ['Green Valley Dairy', 'Dispatch PC'],
] as const
const historyDays = ['28 Nov', '27 Nov', '26 Nov', '25 Nov']
const historyOutcomes: Outcome[] = ['resolved', 'resolved', 'resolved', 'escalated', 'resolved', 'field-visit']

export const sessionHistory: (PastSession & { day: string })[] = [
  ...pastSessions.map((s) => ({ ...s, day: 'Today' })),
  ...Array.from({ length: 28 }, (_, i) => {
    const [customer, device] = historyCustomers[i % historyCustomers.length]
    const hour = 17 - (i % 7)
    return {
      id: `S-${2283 - i}`,
      day: historyDays[Math.floor(i / 7)],
      time: `${String(hour).padStart(2, '0')}:${String((i * 17) % 60).padStart(2, '0')}`,
      agentId: agents[i % agents.length].id,
      customer,
      device,
      durationMin: 6 + ((i * 7) % 24),
      outcome: historyOutcomes[i % historyOutcomes.length],
      ticket: i % 3 === 0 ? undefined : `RMA-${24790 - i * 3}`,
      hasRecording: i % 5 !== 4,
    }
  }),
]

export const defaultSettings = {
  autoReconnect: true,
  backgroundService: true,
  recordAll: true,
  notifyCustomer: true,
  askBeforeConnect: true,
  oneTimePassword: true,
  twoFactorForAgents: true,
  trustedIdsOnly: false,
  idleTimeout: 'never',
  retentionDays: '90',
  idServer: '',
  relayServer: '',
}
