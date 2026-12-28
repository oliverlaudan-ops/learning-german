import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { countWritingWords, writingSets } from '../src/data/goethe-b1-writing'
import { disposeGoetheB1Writing, renderGoetheB1Writing } from '../src/ui/goethe-b1-writing'

const host = () => document.querySelector<HTMLElement>('#writing-tab')!
const click = (selector: string) => host().querySelector<HTMLButtonElement>(selector)!.click()
const input = () => host().querySelector<HTMLTextAreaElement>('textarea')!
function type(text: string) {
  input().value = text
  input().dispatchEvent(new Event('input'))
}

let index = 0
let profile: string
beforeEach(() => {
  document.body.innerHTML = '<main id="writing-tab"></main>'
  profile = 'writing-test-' + index++
  renderGoetheB1Writing(profile)
})
afterEach(() => {
  disposeGoetheB1Writing()
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  document.body.replaceChildren()
})

describe('B1 Schreiben', () => {
  it('uses the Goethe model timings and approximate lengths with original samples', () => {
    expect(writingSets).toHaveLength(4)
    for (const set of writingSets) {
      expect(set.tasks.map(t => [t.minutes, t.words])).toEqual([[20, 80], [25, 80], [15, 40]])
      for (const task of set.tasks) {
        expect(Math.abs(countWritingWords(task.example) - task.words)).toBeLessThan(12)
      }
    }
    const situations = writingSets.flatMap(set => set.tasks.map(task => task.situation))
    expect(new Set(situations).size).toBe(12)
    expect(countWritingWords('„Grüße!“ B1-Probe, wir üben.')).toBe(4)
    expect(countWritingWords(' \n …')).toBe(0)
  })

  it('keeps task drafts and shows examples and self-check only after submission', () => {
    click('[data-writing-start="untimed"]')
    expect(host().textContent).not.toContain('Ein möglicher Mustertext')
    expect(input().getAttribute('spellcheck')).toBe('false')
    type('Hallo Alex!')
    expect(host().querySelector('[data-writing-words]')?.textContent).toBe('2 Wörter')
    click('[data-writing-task="1"]')
    type('Ich bin dafür.')
    click('[data-writing-task="0"]')
    expect(input().value).toBe('Hallo Alex!')
    click('[data-writing-task="2"]')
    type('Sehr geehrter Herr Yilmaz')
    click('[data-writing-submit]')
    expect(host().querySelectorAll('details')).toHaveLength(3)
    expect(host().textContent).toContain('Hallo Alex!')
    expect(host().textContent).toContain('Ein möglicher Mustertext')
    expect(host().querySelectorAll('[data-writing-check]')).toHaveLength(12)
  })

  it('locks the selected set during an attempt and only reveals its own examples', () => {
    const field = host().querySelector<HTMLSelectElement>('[data-writing-set]')!
    expect(field.options).toHaveLength(4)
    field.value = 'set-2'
    field.dispatchEvent(new Event('change'))
    click('[data-writing-start="untimed"]')
    expect(host().querySelector('[data-writing-set]')).toBeNull()
    expect(host().textContent).toContain('Kleidertausch')
    expect(host().textContent).not.toContain('Ein möglicher Mustertext')

    type('Mein Text zum Kleidertausch.')
    disposeGoetheB1Writing()
    renderGoetheB1Writing(profile)
    expect(input().value).toBe('Mein Text zum Kleidertausch.')
    click('[data-writing-task="1"]')
    expect(host().textContent).toContain('Hausaufgaben')
    expect(input().value).toBe('')
    click('[data-writing-task="2"]')
    expect(host().textContent).toContain('Fotokurs')

    click('[data-writing-submit]')
    click('[data-writing-final]')
    expect(host().textContent).toContain('Übungssatz 2')
    expect(host().textContent).toContain('Hallo Mina,')
    expect(host().textContent).not.toContain('Hallo Alex,')
    expect(host().querySelectorAll('[data-writing-check]')).toHaveLength(12)
    const confirm = vi.fn().mockReturnValue(false)
    vi.stubGlobal('confirm', confirm)
    click('[data-writing-reset]')
    expect(host().textContent).toContain('Mein Text zum Kleidertausch.')
    confirm.mockReturnValue(true)
    click('[data-writing-reset]')
    const next = host().querySelector<HTMLSelectElement>('[data-writing-set]')!
    next.value = 'set-1'
    next.dispatchEvent(new Event('change'))
    click('[data-writing-start="untimed"]')
    expect(host().textContent).toContain('Reparaturcafé')
    expect(input().value).toBe('')
  })

  it('confirms incomplete submission and renders text as inert text', () => {
    click('[data-writing-start="untimed"]')
    type('<img src=x>')
    click('[data-writing-submit]')
    expect(host().textContent).toContain('2 Aufgaben sind noch leer')
    expect(host().textContent).not.toContain('Ein möglicher Mustertext')
    click('[data-writing-cancel]')
    expect(input().value).toBe('<img src=x>')
    click('[data-writing-submit]')
    click('[data-writing-final]')
    expect(host().textContent).toContain('<img src=x>')
    expect(host().querySelector('img')).toBeNull()
  })

  it('times out at the deadline and retains the last on-time text', () => {
    vi.useFakeTimers()
    click('[data-writing-start="timed"]')
    expect(host().querySelector('[data-writing-timer]')?.textContent).toBe('60:00')
    expect(host().querySelector('[data-writing-words]')).toBeNull()
    vi.advanceTimersByTime(60_000)
    expect(host().querySelector('[data-writing-timer]')?.textContent).toBe('59:00')
    type('Vor Ablauf.')
    vi.setSystemTime(Date.now() + 59 * 60_000)
    type('Zu spät')
    expect(host().textContent).toContain('Die Zeit ist abgelaufen.')
    expect(host().textContent).toContain('Vor Ablauf.')
    expect(host().textContent).not.toContain('Zu spät')
  })

  it('separates profiles and restores existing drafts and expired attempts on navigation', () => {
    vi.useFakeTimers()
    click('[data-writing-start="timed"]')
    type('Nur in diesem Profil.')
    disposeGoetheB1Writing()
    renderGoetheB1Writing(profile + '-other')
    expect(host().querySelector('textarea')).toBeNull()
    renderGoetheB1Writing(profile)
    expect(input().value).toBe('Nur in diesem Profil.')
    disposeGoetheB1Writing()
    vi.advanceTimersByTime(60 * 60_000)
    renderGoetheB1Writing(profile)
    expect(host().textContent).toContain('Die Zeit ist abgelaufen.')
    expect(host().textContent).toContain('Nur in diesem Profil.')
  })
})
