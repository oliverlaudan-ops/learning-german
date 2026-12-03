import { speakingParts, speakingSets } from '../data/goethe-b1-speaking'
import { createSpeakingPartnerRound, type PartnerView } from './goethe-b1-speaking-partner'
import './goethe-b1-speaking.css'

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const disposeRound = new WeakMap<HTMLElement, () => void>()

/** Session-only notes and self-reflection: no recording, automatic grade or storage. */
export function renderGoetheB1Speaking(): void {
  const host = document.getElementById('speaking-tab')
  if (!host) return
  disposeRound.get(host)?.()
  const candidateRound = createSpeakingPartnerRound()
  const partnerRound = createSpeakingPartnerRound()
  disposeRound.set(host, candidateRound.pause)
  let mode: 'guided' | PartnerView = 'guided'
  let setIndex = 0
  let part = 0
  let finished = false
  let guided = true
  let notes = ['', '', '']
  let checks: boolean[][] = speakingParts.map(p => p.checks.map(() => false))
  const reset = () => { part = 0; finished = false; notes = ['', '', '']; checks = speakingParts.map(p => p.checks.map(() => false)) }
  function show(): void {
    if (!host) return
    const set = speakingSets[setIndex]!
    const current = speakingParts[part]!
    host.innerHTML = `<section class="speaking-entry dashboard-card">
      <p class="card-kicker">PRÜFUNGSVORBEREITUNG · B1 SPRECHEN</p>
      <h2>Sprechen – gemeinsam planen, präsentieren und reagieren</h2>
      <p>Übe die drei Aufgabentypen allein oder mit einer Partnerperson. Sprich laut; Stichpunkte helfen dir, frei zu sprechen.</p>
      <p class="muted">Eigene, Goethe-B1-orientierte Übungen, kein offizielles Prüfungsmaterial und keine vollständige Prüfungssimulation. Keine Aufnahme, Spracherkennung oder automatische Bewertung.</p>
      <label class="speaking-partner-field">Übungsmodus
        <select data-speaking-mode>
          <option value="guided" ${mode === 'guided' ? 'selected' : ''}>Geführte Übung</option>
          <option value="candidate" ${mode === 'candidate' ? 'selected' : ''}>Partnerprobe: Ich übe</option>
          <option value="partner" ${mode === 'partner' ? 'selected' : ''}>Partnerprobe: Ich begleite</option>
        </select>
      </label>
      ${mode !== 'guided' ? (mode === 'candidate' ? candidateRound : partnerRound).render(mode) : `
      <div class="speaking-controls"><label>Übungssatz <select data-speaking-set>${speakingSets.map((s, i) => `<option value="${i}" ${i === setIndex ? 'selected' : ''}>${s.title}</option>`).join('')}</select></label>
      <label><input type="checkbox" data-speaking-guided ${guided ? 'checked' : ''}> Redemittel anzeigen</label></div>
      <p class="muted">Notizen und Selbsteinschätzung bleiben nur in dieser Runde. Beim Wechsel des Bereichs, Profils oder Übungssatzes werden sie zurückgesetzt.</p>
      ${finished ? `<div role="status"><h3>Übungsrunde abgeschlossen</h3><p>Das ist eine Selbsteinschätzung, keine Prüfungsnote. Nicht markierte Punkte sind dein nächster Übungsschwerpunkt.</p>
        ${speakingParts.map((p, i) => `<h4>${p.title}</h4><ul>${p.checks.map((c, j) => `<li>${checks[i]![j] ? '✓ Selbst eingeschätzt' : 'Noch üben'}: ${c}</li>`).join('')}</ul>`).join('')}
        <p>Bitte deine Partnerperson oder eine Lehrkraft um Feedback zu Verständlichkeit, Ausdruck, Sprachrichtigkeit und Gesprächsführung.</p><button class="btn primary" data-speaking-restart>Neue Runde</button></div>`
      : `<p>Aufgabe ${part + 1} von 3</p><h3>${current.title}</h3><p>${current.guidance}</p>
        <article class="speaking-task" lang="de">${part === 0 ? `<h4>${set.plan}</h4><ul>${set.points.map(p => `<li>${p}</li>`).join('')}</ul>` :
          part === 1 ? `<h4>${set.topic}</h4><ol><li>Stelle dein Thema und den Aufbau vor.</li><li>${set.experience}</li><li>${set.country}</li><li>Nenne Vor- und Nachteile mit Beispielen und deine Meinung.</li><li>Beende deinen Vortrag und bedanke dich.</li></ol>` :
          `<h4>Gespräch zum Thema: ${set.topic}</h4><p>Gib Feedback und formuliere eine eigene Frage zur Partnerpräsentation.</p><p><strong>Mögliche Rückfrage an dich:</strong> ${set.question}</p>`}</article>
        ${guided ? `<aside class="speaking-task"><h4>Redemittel</h4><ul>${current.phrases.map(p => `<li>${p}</li>`).join('')}</ul></aside>` : ''}
        <label for="speaking-notes">Deine Stichpunkte (keine auswendig gelernte Antwort)</label><textarea id="speaking-notes" rows="4" maxlength="4000">${escape(notes[part]!)}</textarea>
        <fieldset><legend>Nach dem Sprechen: Was hat geklappt?</legend>${current.checks.map((c, i) => `<label class="speaking-check"><input type="checkbox" data-speaking-check="${i}" ${checks[part]![i] ? 'checked' : ''}> ${c}</label>`).join('')}</fieldset>
        <nav class="speaking-controls" aria-label="Sprechaufgaben"><button class="btn secondary" data-speaking-prev ${part === 0 ? 'disabled' : ''}>← Zurück</button><button class="btn primary" data-speaking-next>${part === 2 ? 'Selbsteinschätzung ansehen' : 'Weiter →'}</button></nav>`}
      <details><summary>English help</summary><p>Part 1: agree on a plan with a partner. Part 2: present a topic, personal experience, your home country, advantages, disadvantages and your opinion. Part 3: give feedback, ask a question and answer a follow-up. Tick the reflection boxes after speaking; they are not an automatic assessment.</p></details>`}
    </section>`
    host.querySelector<HTMLSelectElement>('[data-speaking-mode]')?.addEventListener('change', event => {
      candidateRound.pause()
      const value = (event.target as HTMLSelectElement).value
      mode = value === 'candidate' || value === 'partner' ? value : 'guided'
      show()
      host.querySelector<HTMLSelectElement>('[data-speaking-mode]')?.focus()
    })
    if (mode !== 'guided') {
      (mode === 'candidate' ? candidateRound : partnerRound).bind(host, show)
      return
    }
    host.querySelector('[data-speaking-set]')?.addEventListener('change', e => { setIndex = Number((e.target as HTMLSelectElement).value); reset(); show() })
    host.querySelector('[data-speaking-guided]')?.addEventListener('change', e => { guided = (e.target as HTMLInputElement).checked; show() })
    host.querySelector<HTMLTextAreaElement>('#speaking-notes')?.addEventListener('input', e => { notes[part] = (e.target as HTMLTextAreaElement).value })
    host.querySelectorAll<HTMLInputElement>('[data-speaking-check]').forEach(input => input.addEventListener('change', () => { checks[part]![Number(input.dataset.speakingCheck)] = input.checked }))
    host.querySelector('[data-speaking-prev]')?.addEventListener('click', () => { if (part > 0) part--; show() })
    host.querySelector('[data-speaking-next]')?.addEventListener('click', () => { if (part < 2) part++; else finished = true; show() })
    host.querySelector('[data-speaking-restart]')?.addEventListener('click', () => { reset(); show() })
  }
  show()
}
