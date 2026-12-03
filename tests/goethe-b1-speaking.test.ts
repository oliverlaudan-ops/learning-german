import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderGoetheB1Speaking } from '../src/ui/goethe-b1-speaking'
const click = (selector: string) => document.querySelector<HTMLButtonElement>(selector)!.click()
describe('B1 speaking practice', () => {
  beforeEach(() => { document.body.innerHTML = '<main id="speaking-tab"></main>'; renderGoetheB1Speaking() })
  it('covers planning, presentation and follow-up without an automatic score', () => {
    expect(document.body.textContent).toContain('Gemeinsam etwas planen')
    click('[data-speaking-next]')
    expect(document.body.textContent).toContain('Ein Thema präsentieren')
    expect(document.body.textContent).toContain('Herkunftsland')
    click('[data-speaking-next]')
    expect(document.body.textContent).toContain('Feedback geben und Fragen stellen')
    click('[data-speaking-next]')
    expect(document.body.textContent).toContain('keine Prüfungsnote')
    expect(document.body.textContent).toContain('Noch üben')
    click('[data-speaking-restart]')
    expect(document.body.textContent).toContain('Aufgabe 1 von 3')
  })
  it('preserves escaped notes and checks while navigating and toggling help', () => {
    const notes = document.querySelector<HTMLTextAreaElement>('textarea')!
    notes.value = '</textarea><img src=x onerror=alert(1)>'
    notes.dispatchEvent(new Event('input'))
    click('[data-speaking-check="0"]')
    click('[data-speaking-guided]')
    expect(document.querySelector('aside')).toBeNull()
    expect(document.querySelector('img')).toBeNull()
    click('[data-speaking-next]'); click('[data-speaking-prev]')
    expect(document.querySelector<HTMLTextAreaElement>('textarea')!.value).toBe(notes.value)
    expect(document.querySelector<HTMLInputElement>('[data-speaking-check="0"]')!.checked).toBe(true)
    click('[data-speaking-next]'); click('[data-speaking-next]'); click('[data-speaking-next]')
    expect(document.body.textContent).toContain('✓ Selbst eingeschätzt')
  })
  it('changes sets and clears the previous round', () => {
    click('[data-speaking-next]')
    const select = document.querySelector<HTMLSelectElement>('[data-speaking-set]')!
    select.value = '1'; select.dispatchEvent(new Event('change'))
    expect(document.body.textContent).toContain('Lerngruppe')
    expect(document.body.textContent).toContain('Aufgabe 1 von 3')
    select.value = '2'; select.dispatchEvent(new Event('change'))
    expect(document.body.textContent).toContain('Flohmarkt')
    expect(document.querySelector<HTMLTextAreaElement>('textarea')!.value).toBe('')
  })
})


const choose = (selector: string, value: string) => {
  const field = document.querySelector<HTMLSelectElement>(selector)!
  field.value = value
  field.dispatchEvent(new Event('change'))
}

describe('B1 speaking partner rehearsal', () => {
  const mode = '[data-speaking-mode]'
  beforeEach(() => {
    document.body.innerHTML = '<main id="speaking-tab"></main>'
    renderGoetheB1Speaking()
  })

  it('lets the candidate choose A or B and manually work through all tasks without seeing cues', () => {
    // Switching exercise modes does not reset the guided exercise.
    click('[data-speaking-next]')
    choose(mode, 'candidate')
    expect(document.querySelector('[data-partner-clock]')?.textContent).toBe('15:00')
    expect(document.querySelectorAll('[data-partner-topic] option')).toHaveLength(2)
    choose('[data-partner-topic]', '1')
    expect(document.querySelector('article h4')?.textContent).toContain('Ausflug organisieren')
    const notes = document.querySelector<HTMLTextAreaElement>('#speaking-partner-notes')!
    notes.value = '</textarea><img src=x>'
    notes.dispatchEvent(new Event('input'))
    click('[data-partner-next]')
    expect(document.querySelector('[data-partner-stage]')?.textContent).toBe('Gemeinsam etwas planen')
    click('[data-partner-next]')
    expect(document.querySelector('article h4')?.textContent).toContain('Thema B:')
    expect(document.querySelector<HTMLTextAreaElement>('#speaking-partner-notes')?.value).toBe(notes.value)
    expect(document.querySelector('img')).toBeNull()
    click('[data-partner-next]')
    expect(document.querySelector('[data-partner-stage]')?.textContent).toBe('Feedback und Rückfragen')
    expect(document.querySelector('[data-partner-reveal]')).toBeNull()
    expect(document.body.textContent).not.toContain('am Wochenende arbeiten muss')
    click('[data-partner-next]')
    expect(document.body.textContent).toContain('Deine Selbsteinschätzung')
    click('[data-partner-feedback="0"]')
    click('[data-partner-restart]')
    expect(document.querySelector<HTMLTextAreaElement>('#speaking-partner-notes')?.value).toBe('')
    expect(document.querySelector<HTMLSelectElement>('[data-partner-topic]')?.value).toBe('0')
    choose(mode, 'guided')
    expect(document.body.textContent).toContain('Aufgabe 2 von 3')
  })

  it('reveals only the requested private cue and clears the question when the topic changes', () => {
    choose(mode, 'partner')
    choose('[data-partner-set]', '1')
    const plan = '[data-partner-reveal="planning"]'
    const question = '[data-partner-reveal="question"]'
    expect(document.body.textContent).not.toContain('Samstag geht bei mir')
    click(plan)
    expect(document.body.textContent).toContain('Samstag geht bei mir')
    expect(document.querySelector(plan)?.getAttribute('aria-expanded')).toBe('true')
    click(question)
    expect(document.body.textContent).toContain('unterschiedlich schnell lernt')
    choose('[data-partner-topic]', '1')
    expect(document.body.textContent).not.toContain('unterschiedlich schnell lernt')
    click(question)
    expect(document.body.textContent).toContain('Was kann eine Lerngruppe besser als eine App?')
    expect(document.body.textContent).toContain('Dein Feedback nach der Runde')
    choose(mode, 'candidate')
    expect(document.body.textContent).not.toContain('Was kann eine Lerngruppe besser als eine App?')
    expect(document.querySelector<HTMLSelectElement>('[data-partner-set]')?.value).toBe('0')
  })

  it('counts down, pauses, can reset, and never advances automatically', () => {
    vi.useFakeTimers()
    try {
      choose(mode, 'candidate')
      const clock = () => document.querySelector('[data-partner-clock]')?.textContent
      expect(clock()).toBe('15:00')
      click('[data-partner-start]')
      vi.advanceTimersByTime(2000)
      expect(clock()).toBe('14:58')
      click('[data-partner-pause]')
      vi.advanceTimersByTime(5000)
      expect(clock()).toBe('14:58')
      click('[data-partner-start]')
      vi.advanceTimersByTime(898_000)
      expect(clock()).toBe('0:00')
      expect(document.querySelector('[data-partner-stage]')?.textContent).toBe('Allein vorbereiten')
      expect(document.querySelector('[data-partner-clock-status]')?.textContent).toContain('Die Zeit ist um')
      click('[data-partner-reset-clock]')
      expect(clock()).toBe('15:00')
      click('[data-partner-start]')
      document.getElementById('speaking-tab')!.classList.add('hidden')
      vi.advanceTimersByTime(1000)
      expect(vi.getTimerCount()).toBe(0)
    } finally { vi.useRealTimers() }
  })
})
