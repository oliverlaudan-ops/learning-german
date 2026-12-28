import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { readingExamSets } from '../src/data/goethe-b1-reading-exam-sets'
import { initApp } from '../src/ui/ui'
import { enhanceDashboard } from '../src/ui/dashboard-bootstrap'
import { renderGoetheB1Reading } from '../src/ui/goethe-b1-reading'

const host = () => document.getElementById('reading-tab')!
const button = (selector: string) => document.querySelector<HTMLButtonElement>(selector)!
const click = (selector: string) => button(selector).click()
const examHistory = (profile: string) => JSON.parse(localStorage.getItem('goethe-b1-lesen-probe-v1-' + profile) ?? '[]')
const warmupHistory = (profile: string) => 'goethe-b1-lesen-adverbs-v1-' + profile
function setup() {
  document.body.innerHTML = '<div id="reading-tab" class="tab-content"></div>'
  renderGoetheB1Reading('test-student')
  click('[data-reading-open-exam]')
}
function start(mode: 'timed' | 'untimed') {
  click(`[data-reading-exam-start="${mode}"]`)
}
function changeAnswer(selector: string, value?: string) {
  const element = document.querySelector<HTMLInputElement | HTMLSelectElement>(selector)!
  if (value !== undefined) element.value = value
  else if (element instanceof HTMLInputElement) element.checked = true
  element.dispatchEvent(new Event('change', { bubbles: true }))
}

describe('Goethe B1 reading practice exam', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => {
    document.body.innerHTML = ''
    vi.useRealTimers()
  })

  it.each(readingExamSets)('$label uses the five model formats, 30 answer slots and exact source evidence', ({ parts: readingExamParts }) => {
    expect(readingExamParts.map(p => p.questions.length)).toEqual([6, 6, 7, 7, 4])
    expect(readingExamParts.map(p => p.minutes)).toEqual([10, 20, 10, 15, 10])
    expect(readingExamParts[2]!.texts).toHaveLength(10)
    const matchingAnswers = readingExamParts[2]!.questions.map(q => q.correct)
    expect(matchingAnswers).toContain(10)
    expect(new Set(matchingAnswers).size).toBe(7)
    for (const part of readingExamParts) for (const q of part.questions) {
      expect(q.options[q.correct]).toBeTruthy()
      expect(q.evidence.length).toBeGreaterThan(0)
      for (const item of q.evidence) {
        expect(part.texts.find(t => t.id === item.textId)?.body).toContain(item.quote)
      }
    }
  })

  it('runs through the real B1 Lesen navigation and retains the short practice', () => {
    document.body.innerHTML = '<div id="app"></div>'
    initApp()
    enhanceDashboard()
    click('[data-tab="reading"]')
    expect(host().textContent).toContain('Lesen verstehen')
    click('[data-reading-open-exam]')
    expect(host().textContent).toContain('vollständiger Probetest')
    expect(document.activeElement?.textContent).toContain('vollständiger Probetest')
    click('[data-reading-exam-back]')
    expect(host().textContent).toContain('Adverbs: quick guide')
    expect(document.activeElement).toBe(button('[data-reading-open-exam]'))
  })

  it('holds back answers until submission, preserves part navigation and stores separate profile summaries', () => {
    localStorage.setItem(warmupHistory('test-student'), '[{"score":7}]')
    setup()
    start('untimed')
    changeAnswer('[data-reading-exam-answer="0"][value="0"]')
    expect(host().textContent).toContain('1 / 30 beantwortet')
    expect(host().textContent).not.toContain('Mittwoch ist der Normalfall')
    expect(host().querySelector('mark')).toBeNull()
    click('[data-reading-exam-part="2"]')
    expect(host().textContent).toContain('Passende Anzeigen finden')
    changeAnswer('select[data-reading-exam-answer="12"]', '3')
    click('[data-reading-exam-part="0"]')
    expect(document.querySelector<HTMLInputElement>('[data-reading-exam-answer="0"][value="0"]')!.checked).toBe(true)
    click('[data-reading-exam-confirm="submit"]')
    expect(host().textContent).toContain('28 Antworten sind noch offen.')
    expect(examHistory('test-student')).toHaveLength(0)
    click('[data-reading-exam-apply]')
    expect(host().textContent).toContain('Auswertung: 1 / 30')
    expect(host().textContent).toContain('Teil 3: Passende Anzeigen finden')
    expect(host().textContent).toContain('Mittwoch ist der Normalfall')
    expect(host().querySelector('mark')?.textContent).toContain('erst am Donnerstag')
    expect(examHistory('test-student')).toEqual([expect.objectContaining({ total: 30, score: 1, reason: 'submitted', mode: 'untimed' })])
    expect(examHistory('test-student')[0].parts[2]).toEqual({ score: 1, total: 7 })
    expect(examHistory('other')).toHaveLength(0)
    expect(localStorage.getItem(warmupHistory('test-student'))).toBe('[{"score":7}]')
  })

  it('runs the second set and keeps each set\'s history', () => {
    setup()
    start('untimed')
    click('[data-reading-exam-confirm="submit"]')
    click('[data-reading-exam-apply]')
    click('[data-reading-exam-intro]')
    changeAnswer('[data-reading-exam-set]', 'weidenfeld-2')
    expect(host().textContent).not.toContain('Letzter Versuch')
    start('untimed')
    expect(host().textContent).toContain('Fahrrad zur Arbeit')
    changeAnswer('[data-reading-exam-answer="0"][value="1"]')
    click('[data-reading-exam-confirm="submit"]')
    click('[data-reading-exam-apply]')
    expect(host().textContent).toContain('Auswertung: 1 / 30')
    expect(examHistory('test-student').map((x: { setId: string }) => x.setId)).toEqual(['lindenau-1', 'weidenfeld-2'])
  })

  it('starts at 65 minutes and automatically submits exactly once on timeout', () => {
    vi.useFakeTimers()
    setup()
    start('timed')
    expect(host().querySelector('[role="timer"]')?.textContent).toBe('65:00')
    changeAnswer('[data-reading-exam-answer="0"][value="1"]')
    vi.advanceTimersByTime(65 * 60 * 1000)
    expect(host().textContent).toContain('Die Zeit ist abgelaufen.')
    expect(examHistory('test-student')).toEqual([expect.objectContaining({ score: 1, reason: 'timeout', mode: 'timed' })])
    vi.advanceTimersByTime(5000)
    expect(examHistory('test-student')).toHaveLength(1)
  })

  it('does not auto-submit an abandoned attempt when the tab changes', () => {
    vi.useFakeTimers()
    setup()
    start('timed')
    host().classList.add('hidden')
    vi.advanceTimersByTime(1000)
    expect(vi.getTimerCount()).toBe(0)
    vi.advanceTimersByTime(65 * 60 * 1000)
    expect(examHistory('test-student')).toHaveLength(0)
  })

  it('abandons a timed attempt after confirmed cancel without storing it', () => {
    vi.useFakeTimers()
    setup()
    start('timed')
    click('[data-reading-exam-confirm="exit"]')
    expect(host().textContent).toContain('Dieser Versuch wird nicht gespeichert.')
    click('[data-reading-exam-apply]')
    expect(host().textContent).toContain('Lesen verstehen')
    expect(examHistory('test-student')).toHaveLength(0)
    expect(vi.getTimerCount()).toBe(0)
  })
})
