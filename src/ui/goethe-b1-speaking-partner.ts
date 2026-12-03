import { speakingPartnerSets, speakingSets } from '../data/goethe-b1-speaking'

export type PartnerView = 'candidate' | 'partner'

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const phases = [
  { title: 'Allein vorbereiten', minutes: 15 },
  { title: 'Gemeinsam etwas planen', minutes: 3 },
  { title: 'Ein Thema präsentieren', minutes: 3 },
  { title: 'Feedback und Rückfragen', minutes: 2 },
  { title: 'Nachbesprechen', minutes: 0 },
] as const
const feedback = [
  'Aufgaben erfüllt: Vorschläge gemacht und einen Plan vereinbart.',
  'Verständlich und frei gesprochen, mit Stichpunkten statt einem Skript.',
  'Beispiele, Vor- und Nachteile und die eigene Meinung genannt.',
  'Passenden Wortschatz und verständliche Satzstrukturen verwendet.',
  'Auf den anderen Beitrag reagiert, eine Frage gestellt und beantwortet.',
] as const

export function createSpeakingPartnerRound() {
  let setIndex = 0
  let topicIndex: 0 | 1 = 0
  let stage = 0
  let notes = ''
  let done = feedback.map(() => false)
  let planningRevealed = false
  let questionRevealed = false
  let remaining = 15 * 60 * 1000
  let deadline: number | null = null
  let interval: number | undefined
  const getRemaining = () => deadline === null ? remaining : Math.max(0, deadline - Date.now())
  const stopInterval = () => { if (interval !== undefined) window.clearInterval(interval); interval = undefined }
  function pause(): void {
    remaining = getRemaining()
    deadline = null
    stopInterval()
  }
  function setStage(value: number): void {
    pause()
    stage = value
    remaining = phases[stage]!.minutes * 60 * 1000
  }
  function reset(): void {
    setStage(0)
    topicIndex = 0
    notes = ''
    done = feedback.map(() => false)
    planningRevealed = false
    questionRevealed = false
  }
  const clockText = () => {
    const seconds = Math.ceil(getRemaining() / 1000)
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
  }
  function render(view: PartnerView): string {
    const set = speakingSets[setIndex]!
    const partnerSet = speakingPartnerSets[setIndex]!
    const topics = [set, partnerSet.alternative] as const
    const topic = topics[topicIndex]
    const otherTopic = topics[topicIndex === 0 ? 1 : 0]
    const topicLetter = topicIndex === 0 ? 'A' : 'B'
    const topicSelect = `<label class="speaking-partner-field">Präsentationsthema
      <select data-partner-topic>${topics.map((item, index) => `<option value="${index}" ${index === topicIndex ? 'selected' : ''}>${index === 0 ? 'A' : 'B'}: ${item.topic}</option>`).join('')}</select>
    </label>`
    const plan = `<article class="speaking-task"><h4>${set.plan}</h4>
      <ul>${set.points.map(point => `<li>${point}</li>`).join('')}</ul></article>`
    const presentation = `<article class="speaking-task"><h4>Thema ${topicLetter}: ${topic.topic}</h4><ol>
      <li>Stelle dein Thema und den Aufbau vor.</li><li>${topic.experience}</li><li>${topic.country}</li>
      <li>Nenne Vor- und Nachteile, Beispiele und deine Meinung.</li><li>Beende deinen Vortrag und bedanke dich.</li></ol></article>`
    const setSelect = `<label class="speaking-partner-field">Übungssatz
      <select data-partner-set>${speakingSets.map((item, index) => `<option value="${index}" ${index === setIndex ? 'selected' : ''}>${item.title}</option>`).join('')}</select></label>`
    const checklist = (heading: string) => `<fieldset><legend>${heading}</legend>
      ${feedback.map((item, index) => `<label class="speaking-check"><input type="checkbox" data-partner-feedback="${index}" ${done[index] ? 'checked' : ''}> ${item}</label>`).join('')}
      </fieldset><p>Nennt eine Stärke und eine Sache, die ihr in der nächsten Runde gezielt übt. Keine Prüfungsnote.</p>`
    const help = `<details><summary>English help</summary><p>Open the same exercise set on your own devices during a call. Select “Ich übe” for the learner and “Ich begleite” for their partner. After preparing alone, tell your partner whether you chose topic A or B. Don't share the partner's screen before practising. Phases do not move on automatically.</p></details>`
    if (view === 'partner') {
      return `<section class="speaking-partner" aria-label="Ansicht für die Übungspartnerperson">
        <h3>Partneransicht</h3><p>Öffne diese Ansicht auf deinem eigenen Gerät und wähle denselben Übungssatz. Teile beim Videoanruf diese Ansicht nicht. Die beiden Geräte sind nicht miteinander verbunden.</p>
        ${setSelect}
        <h4>1 · Gemeinsam planen</h4>
        <p>Warte auf einen ersten Vorschlag. Bring dann eine Änderung ins Gespräch und sucht gemeinsam eine Lösung.</p>
        <button type="button" class="btn secondary" data-partner-reveal="planning" aria-expanded="${planningRevealed}" aria-controls="speaking-private-plan">${planningRevealed ? 'Planänderung verbergen' : 'Planänderung anzeigen'}</button>
        <div id="speaking-private-plan">${planningRevealed ? `<p class="speaking-task">${partnerSet.planCue}</p>` : ''}</div>
        <h4>2 und 3 · Zuhören, selbst sprechen und nachfragen</h4>
        <p>Lass dir nach der Vorbereitung sagen, welches Thema sich die lernende Person ausgesucht hat. Hör ihren Vortrag an und halte bei Bedarf einen kurzen eigenen Vortrag zum anderen Thema, damit sie dir auch eine Frage stellen kann.</p>
        ${topicSelect}<p><strong>Dein mögliches Thema:</strong> ${otherTopic.topic}</p>
        <button type="button" class="btn secondary" data-partner-reveal="question" aria-expanded="${questionRevealed}" aria-controls="speaking-private-question">${questionRevealed ? 'Rückfrage verbergen' : 'Rückfrage anzeigen'}</button>
        <div id="speaking-private-question">${questionRevealed ? `<p class="speaking-task">${topic.question}</p>` : ''}</div>
        <p>Du kannst stattdessen eine eigene Frage stellen, die sich auf ein konkretes Beispiel im Vortrag bezieht.</p>
        ${checklist('Dein Feedback nach der Runde')}${help}
      </section>`
    }
    const phase = phases[stage]!
    const timer = `<div class="speaking-timer">
      <span>Zeitvorschlag: <span class="speaking-clock" role="timer" aria-label="Verbleibende Zeit" data-partner-clock>${clockText()}</span></span>
      <div class="speaking-timer-actions">
        <button type="button" class="btn secondary" data-partner-start>Zeit starten</button>
        <button type="button" class="btn secondary" data-partner-pause disabled>Pause</button>
        <button type="button" class="btn secondary" data-partner-reset-clock>Zeit zurücksetzen</button>
      </div>
      <p class="muted" role="status" data-partner-clock-status></p>
    </div>`
    const phaseBody = [
      `<p>Bereite dich allein vor. Lies die Planungsaufgabe, wähle eines der Präsentationsthemen und notiere kurze Stichpunkte. Sag deiner Partnerperson danach, ob du A oder B gewählt hast. In der Probe sprichst du frei.</p>${topicSelect}${plan}${presentation}`,
      `<p>Macht Vorschläge, reagiert aufeinander und vereinbart einen konkreten Plan.</p>${plan}`,
      `<p>Präsentiere dein gewähltes Thema frei. Nutze deine Stichpunkte bei Bedarf als Gedächtnisstütze.</p>${presentation}`,
      `<p>Gib Rückmeldung zur Präsentation deiner Partnerperson und stelle eine passende Frage. Beantworte anschließend ihre Rückfrage zu deinem Vortrag.</p>`,
      checklist('Deine Selbsteinschätzung'),
    ][stage]!
    return `<section class="speaking-partner" aria-label="Partnerprobe für Lernende">
      <h3>Partnerprobe: Ich übe</h3>
      <p>Startet einen Videoanruf und öffnet auf beiden Geräten <strong>B1 Sprechen</strong>. Deine Partnerperson wählt „Ich begleite“ und denselben Übungssatz. Ihr steuert euren Ablauf selbst.</p>
      ${setSelect}<p class="muted">Ein Wechsel des Übungssatzes beginnt eine neue Runde. Deine Stichpunkte und die Checkliste werden nicht gespeichert.</p>
      <p>Schritt ${stage + 1} von ${phases.length}</p><h4 data-partner-stage tabindex="-1">${phase.title}</h4>
      ${phase.minutes ? timer : ''}${phaseBody}
      ${stage < 4 ? `<label for="speaking-partner-notes">Deine Stichpunkte</label>
        <textarea id="speaking-partner-notes" maxlength="4000" rows="4">${escape(notes)}</textarea>` : ''}
      <nav class="speaking-controls" aria-label="Schritte der Partnerprobe">
        <button type="button" class="btn secondary" data-partner-back ${stage === 0 ? 'disabled' : ''}>Zurück</button>
        ${stage < 4 ? `<button type="button" class="btn primary" data-partner-next>Weiter: ${phases[stage + 1]!.title}</button>`
          : '<button type="button" class="btn primary" data-partner-restart>Neue Partnerprobe</button>'}
      </nav>${help}
    </section>`
  }

  function bind(host: HTMLElement, rerender: () => void): void {
    const heading = () => host.querySelector<HTMLElement>('[data-partner-stage]')?.focus()
    const show = () => { rerender(); heading() }
    host.querySelector<HTMLSelectElement>('[data-partner-set]')?.addEventListener('change', event => {
      setIndex = Number((event.target as HTMLSelectElement).value)
      reset(); rerender()
      host.querySelector<HTMLSelectElement>('[data-partner-set]')?.focus()
    })
    host.querySelector<HTMLSelectElement>('[data-partner-topic]')?.addEventListener('change', event => {
      topicIndex = (event.target as HTMLSelectElement).value === '1' ? 1 : 0
      questionRevealed = false
      rerender()
      host.querySelector<HTMLSelectElement>('[data-partner-topic]')?.focus()
    })
    host.querySelectorAll<HTMLButtonElement>('[data-partner-reveal]').forEach(button => button.addEventListener('click', () => {
      const field = button.dataset.partnerReveal!
      if (field === 'planning') planningRevealed = !planningRevealed
      else questionRevealed = !questionRevealed
      rerender()
      host.querySelector<HTMLButtonElement>(`[data-partner-reveal="${field}"]`)?.focus()
    }))
    host.querySelector<HTMLTextAreaElement>('#speaking-partner-notes')?.addEventListener('input', event => { notes = (event.target as HTMLTextAreaElement).value })
    host.querySelectorAll<HTMLInputElement>('[data-partner-feedback]').forEach(input => input.addEventListener('change', () => { done[Number(input.dataset.partnerFeedback)] = input.checked }))
    host.querySelector('[data-partner-next]')?.addEventListener('click', () => { setStage(stage + 1); show() })
    host.querySelector('[data-partner-back]')?.addEventListener('click', () => { setStage(stage - 1); show() })
    host.querySelector('[data-partner-restart]')?.addEventListener('click', () => { reset(); show() })

    stopInterval()
    const clock = host.querySelector<HTMLElement>('[data-partner-clock]')
    const clockStatus = host.querySelector<HTMLElement>('[data-partner-clock-status]')
    const start = host.querySelector<HTMLButtonElement>('[data-partner-start]')
    const pauseButton = host.querySelector<HTMLButtonElement>('[data-partner-pause]')
    const resetClock = host.querySelector<HTMLButtonElement>('[data-partner-reset-clock]')
    if (!clock || !clockStatus || !start || !pauseButton || !resetClock) return
    const paint = () => {
      if (!clock.isConnected || host.classList.contains('hidden') || host.hidden) { pause(); return }
      const left = getRemaining()
      if (left === 0 && deadline !== null) pause()
      const label = clockText()
      if (clock.textContent !== label) clock.textContent = label
      const status = left === 0 ? 'Die Zeit ist um. Wähle selbst, wann du weitergehst.' : ''
      if (clockStatus.textContent !== status) clockStatus.textContent = status
      start.disabled = deadline !== null || left === 0
      start.textContent = left < phases[stage]!.minutes * 60 * 1000 ? 'Zeit fortsetzen' : 'Zeit starten'
      pauseButton.disabled = deadline === null
    }
    const startTicker = () => { stopInterval(); interval = window.setInterval(paint, 250); paint() }
    start.addEventListener('click', () => { if (deadline === null && remaining > 0) { deadline = Date.now() + remaining; startTicker(); pauseButton.focus() } })
    pauseButton.addEventListener('click', () => { pause(); paint(); if (!start.disabled) start.focus() })
    resetClock.addEventListener('click', () => { setStage(stage); paint() })
    if (deadline !== null) startTicker()
    else paint()
  }

  return { render, bind, pause }
}
