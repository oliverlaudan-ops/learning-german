const key = (profileId: string) => 'goethe-b1-practice-date-v1-' + profileId
const dayMs = 86_400_000

function dateStamp(value: string): number | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return
  const stamp = Date.parse(value + 'T00:00:00Z')
  if (Number.isFinite(stamp) && new Date(stamp).toISOString().slice(0, 10) === value) return stamp
}

function loadDate(profileId: string): string {
  try {
    const value = localStorage.getItem(key(profileId)) ?? ''
    return dateStamp(value) === undefined ? '' : value
  } catch { return '' }
}

export function examDaysAway(value: string, today: Date): number | undefined {
  const localDate = [String(today.getFullYear()).padStart(4, '0'), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-')
  const target = dateStamp(value)
  const current = dateStamp(localDate)
  return target === undefined || current === undefined ? undefined : (target - current) / dayMs
}

function dateSummary(value: string, today: Date): string {
  const stamp = dateStamp(value)
  const days = examDaysAway(value, today)
  if (stamp === undefined || days === undefined) return 'Lesen und Schreiben zuerst. Wähle eine Übung passend zu deiner Zeit.'
  const date = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(stamp)
  if (days < 0) return `Der eingetragene Termin (${date}) ist vorbei. Du kannst einen neuen Termin eintragen oder weiter üben.`
  if (days === 0) return `Der eingetragene Termin ist heute, am ${date}.`
  return `Noch ${days === 1 ? '1 Tag' : days + ' Tage'} bis zum eingetragenen Termin am ${date}. Fokus: Lesen und Schreiben.`
}

export function renderB1DashboardPlan(profileId: string, today = new Date()): string {
  const date = loadDate(profileId)
  return `<section class="dashboard-card b1-dashboard-plan" aria-labelledby="b1-dashboard-title" lang="de">
    <div>
      <p class="card-kicker">DEIN NÄCHSTER LERNSCHRITT</p>
      <h2 id="b1-dashboard-title">B1-Prüfungsvorbereitung</h2>
      <p data-b1-date-summary>${dateSummary(date, today)}</p>
    </div>
    <div class="b1-dashboard-focus">
      <article>
        <h3>Lesen</h3>
        <p>Ca. 10 Minuten: Achte darauf, wie <em>erst</em>, <em>schon</em> und <em>noch</em> die Bedeutung verändern. Du kannst auch direkt in den 65-Minuten-Probetest wechseln.</p>
        <button class="primary-button" type="button" data-b1-destination="reading">Signalwörter üben</button>
      </article>
      <article>
        <h3>Schreiben</h3>
        <p>Beginne ohne Zeitdruck mit der kurzen formellen E-Mail. Wenn du bereit bist, probiere alle drei Aufgaben in 60 Minuten.</p>
        <button class="primary-button" type="button" data-b1-destination="writing">Schreibaufgaben öffnen</button>
      </article>
    </div>
    <div class="b1-dashboard-secondary">
      <button class="secondary-button" type="button" data-b1-destination="speaking">Sprechen üben</button>
      <button class="secondary-button" type="button" data-b1-destination="exam">Hören wiederholen</button>
    </div>
    <details>
      <summary>Prüfungstermin eintragen oder ändern</summary>
      <form class="b1-dashboard-date" data-b1-date-form>
        <label for="b1-dashboard-date">Prüfungstermin</label>
        <input id="b1-dashboard-date" name="date" type="date" value="${date}" aria-describedby="b1-date-privacy">
        <button class="secondary-button" type="submit">Speichern</button>
        <button class="secondary-button" type="button" data-b1-clear-date>Termin entfernen</button>
      </form>
      <small id="b1-date-privacy">Nur in diesem Browser und Profil. Der Termin wird nicht veröffentlicht oder übertragen.</small>
      <p data-b1-date-status role="status"></p>
    </details>
  </section>`
}

const destinations = ['reading', 'writing', 'speaking', 'exam'] as const
type Destination = typeof destinations[number]

export function bindB1DashboardPlan(host: HTMLElement, profileId: string, navigate: (tab: Destination) => void): void {
  host.querySelectorAll<HTMLButtonElement>('[data-b1-destination]').forEach(button => {
    const tab = destinations.find(value => value === button.dataset.b1Destination)
    if (tab) button.onclick = () => navigate(tab)
  })
  const form = host.querySelector<HTMLFormElement>('[data-b1-date-form]')
  const input = form?.querySelector<HTMLInputElement>('input[type="date"]')
  const status = host.querySelector('[data-b1-date-status]')
  const summary = host.querySelector('[data-b1-date-summary]')
  if (!form || !input || !status || !summary) return
  const save = (date: string) => {
    if (date && dateStamp(date) === undefined) {
      status.textContent = 'Bitte gib ein gültiges Datum ein.'
      return
    }
    try {
      if (date) localStorage.setItem(key(profileId), date)
      else localStorage.removeItem(key(profileId))
    } catch {
      status.textContent = 'Der Browser hat die Änderung nicht gespeichert.'
      return
    }
    input.value = date
    summary.textContent = dateSummary(date, new Date())
    status.textContent = date ? 'Termin gespeichert.' : 'Termin entfernt.'
  }
  form.onsubmit = event => {
    event.preventDefault()
    if (!input.value) { status.textContent = 'Wähle zuerst ein Datum.'; return }
    save(input.value)
  }
  form.querySelector<HTMLButtonElement>('[data-b1-clear-date]')?.addEventListener('click', () => save(''))
}
