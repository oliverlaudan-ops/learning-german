import { beforeEach, describe, expect, it } from 'vitest'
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
