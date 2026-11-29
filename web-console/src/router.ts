import { useSyncExternalStore } from 'react'

export const pages = ['dashboard', 'sessions', 'devices', 'recordings', 'agents', 'settings'] as const
export type Page = (typeof pages)[number]

function readPage(): Page {
  const hash = window.location.hash.replace(/^#/, '')
  return (pages as readonly string[]).includes(hash) ? (hash as Page) : 'dashboard'
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export function usePage(): Page {
  return useSyncExternalStore(subscribe, readPage)
}
