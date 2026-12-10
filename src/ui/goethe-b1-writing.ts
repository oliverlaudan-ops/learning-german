import { countWritingWords, writingChecklist, writingSets, type WritingSet } from '../data/goethe-b1-writing'
import './goethe-b1-writing.css'

type Attempt = {
  set: WritingSet
  index: number
  deadline: number | null
  drafts: string[]
  result?: 'submitted' | 'timeout'
  checked: Set<string>
}

const attempts = new Map<string, Attempt>()
const duration = (set: WritingSet) => set.tasks.reduce((sum, task) => sum + task.minutes, 0)
const escape = (text: string) => text.replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]!))
let stopTimer: (() => void) | undefined

export function disposeGoetheB1Writing() {
  stopTimer?.()
  stopTimer = undefined
}

export function renderGoetheB1Writing(profileId: string): void {
  const host = document.getElementById('writing-tab')
  if (!host) return
  const root = host
  disposeGoetheB1Writing()
  let attempt = attempts.get(profileId)
  let selectedSet = attempt?.set ?? writingSets[0]
  let confirmSubmit = false
  let interval: number | undefined

  const stop = () => {
    if (interval !== undefined) window.clearInterval(interval)
    interval = undefined
  }
  stopTimer = stop

  const nowRemaining = (a: Attempt) => a.deadline === null ? null : Math.max(0, Math.ceil((a.deadline - Date.now()) / 1000))
  const timeText = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
  const focusHeading = () => root.querySelector<HTMLElement>('[data-writing-heading]')?.focus()
  const filled = (a: Attempt) => a.drafts.filter(draft => draft.trim()).length

  function finish(reason: NonNullable<Attempt['result']>) {
    if (!attempt || attempt.result) return
    attempt.result = reason
    confirmSubmit = false
    stop()
    show()
    focusHeading()
  }

  function tick() {
    if (!root.isConnected || root.hidden || root.classList.contains('hidden')) {
      stop()
      return
    }
    if (!attempt || attempt.result) return
    const left = nowRemaining(attempt)
    if (left === null) return
    if (left === 0) { finish('timeout'); return }
    const timer = root.querySelector('[data-writing-timer]')
    if (timer) timer.textContent = timeText(left)
    const warning = root.querySelector('[data-writing-warning]')
    if (left <= 60 && warning && !warning.textContent) warning.textContent = 'Noch höchstens eine Minute.'
  }

  function start(timed: boolean) {
    stop()
    attempt = {
      set: selectedSet,
      index: 0,
      deadline: timed ? Date.now() + duration(selectedSet) * 60_000 : null,
      drafts: selectedSet.tasks.map(() => ''),
      checked: new Set(),
    }
    attempts.set(profileId, attempt)
    show()
    focusHeading()
    if (timed) interval = window.setInterval(tick, 250)
  }

  function intro() {
    return `
      <h2 tabindex="-1" data-writing-heading>B1 Schreiben: vollständiger Probetest</h2>
      <p>Schreibe eine persönliche E-Mail, einen Forumsbeitrag und eine kurze formelle E-Mail. Die Mustertexte und der Selbstcheck erscheinen erst nach der Abgabe.</p>
      <p>Im Probetest hast du insgesamt <strong>${duration(selectedSet)} Minuten</strong>. Die Zeitangaben pro Aufgabe sind Empfehlungen. Du kannst frei zwischen den Aufgaben wechseln. Arbeite für die Prüfungssimulation ohne Wörterbuch oder Übersetzungshilfe.</p>
      <p class="writing-note">Deine Texte bleiben nur auf dieser geöffneten Seite. Du kannst zu einem anderen Portalbereich wechseln, aber die Uhr läuft weiter. Beim Neuladen oder Schließen gehen die Texte verloren.</p>
      <div class="writing-set-field">
        <label for="writing-set"><strong>Übungssatz wählen</strong></label>
        <select id="writing-set" data-writing-set>${writingSets.map(set => `<option value="${set.id}" ${set.id === selectedSet.id ? 'selected' : ''}>${escape(set.label)}</option>`).join('')}</select>
      </div>
      <div class="writing-actions">
        <button type="button" class="btn primary" data-writing-start="timed">Probetest mit ${duration(selectedSet)} Minuten starten</button>
        <button type="button" class="btn secondary" data-writing-start="untimed">Ohne Zeitlimit üben</button>
      </div>
      <p class="muted">Eigene Aufgaben im Goethe-B1-Format. <a href="https://bfu.goethe.de/b1_mod/schreiben.php" target="_blank" rel="noopener noreferrer">Offizieller Goethe-Modellsatz</a></p>`
  }

  function confirmText(a: Attempt) {
    const open = a.set.tasks.length - filled(a)
    const prefix = open === 1 ? 'Eine Aufgabe ist noch leer. ' : open > 1 ? `${open} Aufgaben sind noch leer. ` : ''
    return prefix + 'Jetzt abgeben? Die Mustertexte werden dann sichtbar.'
  }

  function editor(a: Attempt) {
    const task = a.set.tasks[a.index]!
    const left = nowRemaining(a)
    return `
      <h2 tabindex="-1" data-writing-heading>Aufgabe ${a.index + 1}: ${escape(task.title)}</h2>
      <div class="writing-toolbar">
        <p><strong>${escape(a.set.label)}</strong></p>
        <p data-writing-progress>${filled(a)} / ${a.set.tasks.length} begonnen</p>
        ${left === null ? '<p>Ohne Zeitlimit</p>' : `<p>Restzeit: <strong role="timer" data-writing-timer>${timeText(left)}</strong></p>`}
      </div>
      <p role="status" data-writing-warning></p>
      <div role="group" aria-label="Aufgabe wählen" class="writing-actions">
        ${a.set.tasks.map((_, i) => `<button type="button" class="btn secondary" data-writing-task="${i}" ${i === a.index ? 'aria-current="step" disabled' : ''}>Aufgabe ${i + 1}</button>`).join('')}
      </div>
      <section class="writing-card">
        <p><strong>Ca. ${task.words} Wörter · Richtzeit: ${task.minutes} Min.</strong></p>
        <p>${escape(task.situation)}</p>
        ${task.quote ? `<blockquote>${escape(task.quote)}</blockquote>` : ''}
        <ul>${task.points.map(point => `<li>${escape(point)}</li>`).join('')}</ul>
        <label for="writing-answer"><strong>Dein Text</strong></label>
        <textarea id="writing-answer" rows="8" lang="de" spellcheck="false" autocorrect="off" autocomplete="off"></textarea>
        ${left === null ? `<p class="muted" data-writing-words>${countWritingWords(a.drafts[a.index]!)} Wörter</p>` : ''}
      </section>
      ${confirmSubmit ? `<p class="writing-note" id="writing-confirm">${confirmText(a)}</p>
        <div class="writing-actions"><button type="button" class="btn primary" data-writing-final aria-describedby="writing-confirm">Trotzdem abgeben</button><button type="button" class="btn secondary" data-writing-cancel>Weiterschreiben</button></div>`
        : '<button type="button" class="btn primary" data-writing-submit>Alle Aufgaben abgeben</button>'}`
  }

  function review(a: Attempt) {
    return `
      <h2 tabindex="-1" data-writing-heading>B1 Schreiben: Selbstcheck</h2>
      <p><strong>${escape(a.set.label)}</strong></p>
      <p>${a.result === 'timeout' ? 'Die Zeit ist abgelaufen.' : 'Du hast abgegeben.'} ${filled(a)} von ${a.set.tasks.length} Aufgaben enthalten Text. Vergleiche deine Texte mit den Beispielen. Das Portal vergibt keine Punkte und korrigiert nicht automatisch.</p>
      ${a.set.tasks.map((task, i) => `<details class="writing-card" ${i === 0 ? 'open' : ''}>
        <summary>Aufgabe ${i + 1}: ${escape(task.title)}</summary>
        <h3>Dein Text · ${countWritingWords(a.drafts[i]!)} Wörter</h3>
        <p class="writing-prose">${escape(a.drafts[i]!.trim() || 'Nicht beantwortet.')}</p>
        <h3>Ein möglicher Mustertext</h3>
        <p class="writing-prose">${escape(task.example)}</p>
        <p class="writing-note">${escape(task.compare)}</p>
        <fieldset><legend>Mein Selbstcheck</legend>
          ${writingChecklist.map(([label, hint], j) => `<label class="writing-check"><input type="checkbox" data-writing-check="${i}-${j}" ${a.checked.has(i + '-' + j) ? 'checked' : ''}><span><strong>${label}:</strong> ${hint}</span></label>`).join('')}
        </fieldset>
      </details>`).join('')}
      <button type="button" class="btn secondary" data-writing-reset>Neue Runde wählen</button>`
  }

  function show() {
    const a = attempt
    root.innerHTML = `<section class="writing-module" lang="de">${!a ? intro() : a.result ? review(a) : editor(a)}</section>`
    root.querySelectorAll<HTMLButtonElement>('[data-writing-start]').forEach(button => {
      button.onclick = () => start(button.dataset.writingStart === 'timed')
    })
    if (!a) {
      const field = root.querySelector<HTMLSelectElement>('[data-writing-set]')
      if (field) field.onchange = () => {
        selectedSet = writingSets.find(set => set.id === field.value) ?? writingSets[0]
      }
      return
    }
    const textarea = root.querySelector<HTMLTextAreaElement>('#writing-answer')
    if (textarea) {
      textarea.value = a.drafts[a.index]!
      textarea.oninput = () => {
        if (nowRemaining(a) === 0) { finish('timeout'); return }
        a.drafts[a.index] = textarea.value
        const progress = root.querySelector('[data-writing-progress]')
        if (progress) progress.textContent = `${filled(a)} / ${a.set.tasks.length} begonnen`
        const words = root.querySelector('[data-writing-words]')
        if (words) words.textContent = `${countWritingWords(textarea.value)} Wörter`
        const confirmation = root.querySelector('#writing-confirm')
        if (confirmation) confirmation.textContent = confirmText(a)
      }
    }
    root.querySelectorAll<HTMLButtonElement>('[data-writing-task]').forEach(button => {
      button.onclick = () => {
        if (nowRemaining(a) === 0) { finish('timeout'); return }
        a.index = Number(button.dataset.writingTask)
        confirmSubmit = false
        show()
        focusHeading()
      }
    })
    const bind = (selector: string, handler: () => void) => {
      const button = root.querySelector<HTMLButtonElement>(selector)
      if (button) button.onclick = handler
    }
    bind('[data-writing-submit]', () => {
      if (nowRemaining(a) === 0) { finish('timeout'); return }
      if (filled(a) === a.set.tasks.length) { finish('submitted'); return }
      confirmSubmit = true
      show()
      root.querySelector<HTMLElement>('[data-writing-cancel]')?.focus()
    })
    bind('[data-writing-final]', () => finish(nowRemaining(a) === 0 ? 'timeout' : 'submitted'))
    bind('[data-writing-cancel]', () => {
      confirmSubmit = false
      show()
      root.querySelector<HTMLElement>('#writing-answer')?.focus()
    })
    bind('[data-writing-reset]', () => {
      if (filled(a) && !window.confirm('Eine neue Runde ersetzt die Texte dieses Versuchs. Möchtest du fortfahren?')) return
      attempts.delete(profileId)
      attempt = undefined
      show()
      focusHeading()
    })
    root.querySelectorAll<HTMLInputElement>('[data-writing-check]').forEach(input => {
      input.onchange = () => {
        const k = input.dataset.writingCheck!
        if (input.checked) a.checked.add(k)
        else a.checked.delete(k)
      }
    })
  }

  if (attempt && !attempt.result && nowRemaining(attempt) === 0) attempt.result = 'timeout'
  show()
  if (attempt && !attempt.result && attempt.deadline !== null) interval = window.setInterval(tick, 250)
}
