import { afterEach, describe, expect, it, vi } from 'vitest'
import { bindB1DashboardPlan, examDaysAway, renderB1DashboardPlan } from '../src/ui/b1-dashboard-plan'
import { initApp } from '../src/ui/ui'
import { enhanceDashboard } from '../src/ui/dashboard-bootstrap'

afterEach(() => {
  localStorage.clear()
  document.body.replaceChildren()
})

describe('B1 dashboard plan', () => {
  it('calculates calendar days, including same-day and past dates, and rejects invalid input', () => {
    const today = new Date(2027, 0, 29, 23, 55)
    expect(examDaysAway('2027-01-30', today)).toBe(1)
    expect(examDaysAway('2027-01-29', today)).toBe(0)
    expect(examDaysAway('2027-01-28', today)).toBe(-1)
    expect(examDaysAway('2027-02-29', today)).toBeUndefined()
    expect(examDaysAway('2028-02-29', new Date(2028, 1, 28))).toBe(1)
  })

  it('stores, isolates and removes the date; does not embed it in other profiles', () => {
    const host = document.createElement('main')
    host.innerHTML = renderB1DashboardPlan('p1')
    bindB1DashboardPlan(host, 'p1', vi.fn())
    expect(host.textContent).not.toContain('19. März')
    const date = host.querySelector<HTMLInputElement>('input[type="date"]')!
    date.value = '2028-03-19'
    host.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }))
    expect(host.querySelector('[role=status]')!.textContent).toBe('Termin gespeichert.')
    expect(renderB1DashboardPlan('p1', new Date(2028, 2, 9))).toContain('Noch 10 Tage')
    expect(renderB1DashboardPlan('p1', new Date(2028, 2, 19))).toContain('Termin ist heute')
    expect(renderB1DashboardPlan('p1', new Date(2028, 2, 20))).toContain('ist vorbei')
    expect(renderB1DashboardPlan('p2')).not.toContain('2028-03-19')
    host.querySelector<HTMLButtonElement>('[data-b1-clear-date]')!.click()
    expect(renderB1DashboardPlan('p1')).not.toContain('2028-03-19')
  })

  it('opens the actual reading and writing areas and preserves the other modules', () => {
    document.body.innerHTML = '<div id="app"></div>'
    initApp()
    enhanceDashboard()
    const open = (id: string) => {
      document.querySelector<HTMLButtonElement>(`[data-b1-destination="${id}"]`)!.click()
      expect(document.getElementById(id + '-tab')!.classList.contains('hidden')).toBe(false)
      document.querySelector<HTMLButtonElement>('[data-tab="dashboard"]')!.click()
    }
    const headings = [...document.querySelectorAll('.b1-dashboard-focus h3')].map(x => x.textContent)
    expect(headings).toEqual(['Lesen', 'Schreiben'])
    open('reading')
    open('writing')
    open('speaking')
    open('exam')
    expect(document.getElementById('exam-tab')!.textContent).not.toContain('0 days until')
  })
})
