import { type ExamPart, type ExamQuestion } from '../data/goethe-b1-reading-exam'
import { readingExamSets } from '../data/goethe-b1-reading-exam-sets'

const seconds = 65 * 60
type ExamMode = 'timed' | 'untimed'
type FinishReason = 'submitted' | 'timeout'
type ExamHistory = {
  setId: string; mode: ExamMode; reason: FinishReason; completedAt: number
  score: number; total: number; parts: { score: number; total: number }[]
}

const key = (profileId: string) => 'goethe-b1-lesen-probe-v1-' + profileId
const escape = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))
const clockText = (remaining: number) => `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`
const answerLabel = (question: ExamQuestion, index: number, part: ExamPart) =>
  question.options.length === 3 && !part.matching
    ? `${'abc'[index]}) ${question.options[index]}`
    : question.options[index]!

function getHistory(profileId: string): ExamHistory[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key(profileId)) ?? '[]')
    if (!Array.isArray(data)) return []
    return data.filter((x): x is ExamHistory => x && readingExamSets.some(set => set.id === x.setId) &&
      Number.isFinite(x.score) && Number.isFinite(x.total) && Number.isFinite(x.completedAt))
  } catch { return [] }
}

function saveHistory(profileId: string, attempt: ExamHistory): void {
  try {
    localStorage.setItem(key(profileId), JSON.stringify([...getHistory(profileId), attempt].slice(-50)))
  } catch { /* Optional local profile history; the result still works. */ }
}

export function attachReadingExam(host: HTMLElement, profileId: string, onBack: () => void): void {
  let selected = readingExamSets[0]
  let readingExamParts = selected.parts
  const questionStart = () => readingExamParts.map((_, pi) =>
    readingExamParts.slice(0, pi).reduce((n, part) => n + part.questions.length, 0))
  const total = readingExamParts.reduce((n, part) => n + part.questions.length, 0)
  let index = 0
  let mode: ExamMode | undefined
  let answers: (number | undefined)[] = new Array(total).fill(undefined)
  let deadline = 0
  let interval: number | undefined
  let result: ExamHistory | undefined
  let confirmation: 'submit' | 'exit' | undefined
  const stop = () => {
    if (interval !== undefined) window.clearInterval(interval)
    interval = undefined
  }
  host.addEventListener('reading-exam-dispose', stop, { once: true })
  const currentHeight = () => host.querySelector<HTMLElement>('[data-reading-exam-heading]')
  const isGone = () => !host.isConnected || Boolean(host.closest('.tab-content.hidden, [hidden]'))
  const remaining = () => Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
  const answered = () => answers.filter(a => a !== undefined).length
  const hit = (question: ExamQuestion, n: number) => answers[n] === question.correct
  function goBack() {
    stop()
    const tab = host.closest('#reading-tab')
    onBack()
    tab?.querySelector<HTMLElement>('[data-reading-open-exam]')?.focus()
  }

  function finish(reason: FinishReason) {
    if (!mode || result) return
    stop()
    confirmation = undefined
    const parts = readingExamParts.map((part, pi) => ({
      score: part.questions.filter((q, qi) => hit(q, questionStart()[pi]! + qi)).length,
      total: part.questions.length,
    }))
    result = {
      setId: selected.id, mode, reason, completedAt: Date.now(),
      score: parts.reduce((n, p) => n + p.score, 0), total, parts,
    }
    saveHistory(profileId, result)
    show()
    currentHeight()?.focus()
  }

  function tick() {
    if (isGone()) { stop(); return }
    const value = remaining()
    if (value === 0) { finish('timeout'); return }
    const timer = host.querySelector('[data-reading-exam-timer]')
    if (timer) timer.textContent = clockText(value)
    const warning = host.querySelector('[data-reading-exam-timer-warning]')
    if (value <= 60 && warning && !warning.textContent) warning.textContent = 'Noch höchstens eine Minute.'
  }

  function start(value: ExamMode) {
    stop()
    mode = value
    index = 0
    answers = new Array(total).fill(undefined)
    confirmation = undefined
    result = undefined
    deadline = value === 'timed' ? Date.now() + seconds * 1000 : 0
    show()
    currentHeight()?.focus()
    if (value === 'timed') interval = window.setInterval(tick, 250)
  }

  function setAnswer(n: number, raw: string) {
    // At the deadline the last saved answer wins, even before an interval tick.
    if (mode === 'timed' && remaining() === 0) { finish('timeout'); return }
    answers[n] = raw === '' ? undefined : Number(raw)
    const count = host.querySelector('[data-reading-exam-count]')
    if (count) count.textContent = `${answered()} / ${total} beantwortet`
  }

  const links = `<p class="reading-disclaimer">Eigenes Übungsmaterial im Goethe-B1-Format, kein offizieller Test. <a href="https://bfu.goethe.de/b1_mod/lesen.php" target="_blank" rel="noopener noreferrer">Offizieller Goethe-Modellsatz</a></p>`

  function intro() {
    const history = getHistory(profileId)
    const last = history.filter(x => x.setId === selected.id).pop()
    return `
      <h2 tabindex="-1" data-reading-exam-heading>B1 Lesen: vollständiger Probetest</h2>
      <p>${readingExamSets.length} Übungssätze mit jeweils fünf Teilen und ${total} Fragen. Du bekommst die Lösungen erst nach der Abgabe.</p>
      <p>In der Prüfung stehen dir insgesamt 65 Minuten zur Verfügung. Du kannst zwischen den Teilen wechseln. Für eine möglichst realistische Probe arbeitest du ohne Wörterbuch und ohne Übersetzungshilfe.</p>
      <p class="reading-note">Bleibe während des Versuchs im Bereich B1 Lesen und wechsle nicht das Profil. Unvollständige Versuche werden nicht gespeichert. Abgegebene Ergebnisse bleiben in diesem Browser.</p>
      <p><label>Übungssatz <select data-reading-exam-set>${readingExamSets.map(set => `<option value="${set.id}" ${set.id === selected.id ? 'selected' : ''}>${set.label}</option>`).join('')}</select></label></p>
      ${last ? `<p>Letzter Versuch: <strong>${last.score} / ${last.total}</strong></p>` : ''}
      <div class="reading-exam-actions">
        <button class="btn primary" type="button" data-reading-exam-start="timed">Probetest mit 65 Minuten starten</button>
        <button class="btn secondary" type="button" data-reading-exam-start="untimed">Ohne Zeitlimit üben</button>
        <button class="btn secondary" type="button" data-reading-exam-back>Zu den Kurzaufgaben</button>
      </div>`
  }

  function review() {
    if (!result) return ''
    return `
      <h2 tabindex="-1" data-reading-exam-heading>Auswertung: ${result.score} / ${total}</h2>
      <p>${result.reason === 'timeout' ? 'Die Zeit ist abgelaufen. Gespeicherte Antworten wurden ausgewertet.' : 'Du hast den Probetest abgegeben.'} ${total - answered()} offen gelassen. Das ist ein Übungsergebnis, keine offizielle Bewertung.</p>
      <ul class="reading-exam-part-scores">${result.parts.map((part, pi) => `<li><a href="#reading-exam-review-${pi + 1}">Teil ${pi + 1}: ${escape(readingExamParts[pi]!.title)}</a> <strong>${part.score} / ${part.total}</strong></li>`).join('')}</ul>
      ${readingExamParts.map((part, pi) => `<section class="reading-review reading-exam-review" id="reading-exam-review-${pi + 1}">
        <h3>Teil ${pi + 1}: ${escape(part.title)}</h3>
        ${part.questions.map((q, qi) => {
          const n = questionStart()[pi]! + qi
          const a = answers[n]
          return `<article class="reading-exam-review-item">
            <h4>${n + 1}. ${escape(q.prompt)}</h4>
            <p><strong>${a === undefined ? 'Offen' : hit(q, n) ? 'Richtig' : 'Falsch'}</strong>${a === undefined ? '' : `: ${escape(answerLabel(q, a, part))}`}</p>
            ${hit(q, n) ? '' : `<p>Richtige Antwort: <strong>${escape(answerLabel(q, q.correct, part))}</strong></p>`}
            ${q.evidence.map(item => {
              const source = part.texts.find(t => t.id === item.textId)!
              return `<blockquote><span>${escape(source.title)}:</span> <mark>„${escape(item.quote)}“</mark></blockquote>`
            }).join('')}
            <p>${escape(q.explanation)}</p>
          </article>`
        }).join('')}
      </section>`).join('')}
      <div class="reading-exam-actions"><button class="btn secondary" type="button" data-reading-exam-intro>Neuen Versuch vorbereiten</button><button class="btn secondary" type="button" data-reading-exam-back>Zu den Kurzaufgaben</button></div>`
  }

  function exercise() {
    const part = readingExamParts[index]!
    return `
      <h2 tabindex="-1" data-reading-exam-heading>Teil ${index + 1} von 5: ${escape(part.title)}</h2>
      <div class="reading-exam-bar">
        <p data-reading-exam-count aria-live="polite">${answered()} / ${total} beantwortet</p>
        ${mode === 'timed' ? `<p>Restzeit: <strong role="timer" data-reading-exam-timer>${clockText(remaining())}</strong><span class="reading-exam-warning" role="status" data-reading-exam-timer-warning>${remaining() <= 60 ? 'Noch höchstens eine Minute.' : ''}</span></p>` : '<p>Ohne Zeitlimit</p>'}
      </div>
      <nav class="reading-exam-actions" aria-label="Prüfungsteile">${readingExamParts.map((_, pi) => `<button class="btn secondary" type="button" data-reading-exam-part="${pi}" ${index === pi ? 'aria-current="step"' : ''}>Teil ${pi + 1}</button>`).join('')}</nav>
      <p>${escape(part.instructions)} Richtzeit: ${part.minutes} Minuten.</p>
      <div class="reading-exam-texts">${part.texts.map((t, i) => `<article class="reading-text"><h3>${escape(t.title)}</h3>${index === 1 ? `<p><strong>Fragen ${i === 0 ? '7–9' : '10–12'}</strong></p>` : ''}${t.body.split('\n\n').map(p => `<p>${escape(p)}</p>`).join('')}</article>`).join('')}</div>
      ${part.questions.map((q, qi) => {
        const n = questionStart()[index]! + qi
        if (part.matching) return `<div class="reading-question reading-exam-select"><label for="reading-exam-q-${n}"><strong>${n + 1}. ${escape(q.prompt)}</strong></label><select id="reading-exam-q-${n}" data-reading-exam-answer="${n}"><option value="">Antwort wählen</option>${q.options.map((option, oi) => `<option value="${oi}" ${answers[n] === oi ? 'selected' : ''}>${escape(option)}</option>`).join('')}</select></div>`
        return `<fieldset class="reading-question"><legend>${n + 1}. ${escape(q.prompt)}</legend>
          ${q.options.map((_, oi) => `<label><input type="radio" name="reading-exam-q-${n}" data-reading-exam-answer="${n}" value="${oi}" ${answers[n] === oi ? 'checked' : ''}> ${escape(answerLabel(q, oi, part))}</label>`).join('')}
        </fieldset>`
      }).join('')}
      <div class="reading-exam-actions">
        ${index > 0 ? `<button class="btn secondary" type="button" data-reading-exam-part="${index - 1}">← Vorheriger Teil</button>` : ''}
        ${index + 1 < readingExamParts.length ? `<button class="btn primary" type="button" data-reading-exam-part="${index + 1}">Nächster Teil →</button>` : ''}
        <button class="btn secondary" type="button" data-reading-exam-confirm="submit">Probetest abgeben</button>
        <button class="btn secondary" type="button" data-reading-exam-confirm="exit">Versuch abbrechen</button>
      </div>
      ${confirmation ? `<div class="reading-exam-confirm reading-review"><p>${confirmation === 'submit' ? `Abgeben? ${total - answered()} Antworten sind noch offen.` : 'Abbrechen? Dieser Versuch wird nicht gespeichert.'}</p>
        <div class="reading-exam-actions"><button class="btn primary" type="button" data-reading-exam-apply>${confirmation === 'submit' ? 'Ja, auswerten' : 'Ja, abbrechen'}</button>
        <button class="btn secondary" type="button" data-reading-exam-continue>Weiter bearbeiten</button></div></div>` : ''}`
  }

  function show() {
    host.innerHTML = `<section class="reading-entry reading-exam dashboard-card" lang="de"><p class="card-kicker">GOETHE-ZERTIFIKAT B1 · LESEN</p>${result ? review() : mode ? exercise() : intro()}${links}</section>`
    host.querySelector<HTMLSelectElement>('[data-reading-exam-set]')?.addEventListener('change', event => {
      const id = (event.target as HTMLSelectElement).value
      selected = readingExamSets.find(set => set.id === id) ?? readingExamSets[0]
      readingExamParts = selected.parts
      show()
      host.querySelector<HTMLElement>('[data-reading-exam-set]')?.focus()
    })
    host.querySelectorAll<HTMLButtonElement>('[data-reading-exam-start]').forEach(button => button.addEventListener('click', () => start(button.dataset.readingExamStart as ExamMode)))
    host.querySelectorAll<HTMLButtonElement>('[data-reading-exam-part]').forEach(button => button.addEventListener('click', () => {
      index = Number(button.dataset.readingExamPart)
      confirmation = undefined
      show()
      currentHeight()?.focus()
    }))
    host.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-reading-exam-answer]').forEach(control =>
      control.addEventListener('change', () => setAnswer(Number(control.dataset.readingExamAnswer), control.value)))
    host.querySelectorAll<HTMLButtonElement>('[data-reading-exam-confirm]').forEach(button => button.addEventListener('click', () => {
      confirmation = button.dataset.readingExamConfirm as typeof confirmation
      show()
      host.querySelector<HTMLElement>('[data-reading-exam-continue]')?.focus()
    }))
    host.querySelector('[data-reading-exam-apply]')?.addEventListener('click', () => {
      if (confirmation === 'submit') finish(mode === 'timed' && remaining() === 0 ? 'timeout' : 'submitted')
      else goBack()
    })
    host.querySelector('[data-reading-exam-continue]')?.addEventListener('click', () => {
      confirmation = undefined
      show()
      host.querySelector<HTMLElement>('[data-reading-exam-confirm]')?.focus()
    })
    host.querySelector('[data-reading-exam-intro]')?.addEventListener('click', () => {
      mode = undefined
      result = undefined
      show()
      currentHeight()?.focus()
    })
    host.querySelector('[data-reading-exam-back]')?.addEventListener('click', goBack)
  }

  show()
}
