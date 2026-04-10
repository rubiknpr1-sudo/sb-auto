declare global {
  interface Window {
    ym?: (id: number, method: string, goal: string) => void
    __ymId?: number
  }
}

export function reachGoal(goal: string) {
  if (typeof window !== 'undefined' && window.ym && window.__ymId) {
    window.ym(window.__ymId, 'reachGoal', goal)
  }
}
