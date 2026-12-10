import { listeningProgress, type FullAttempt } from '../data/goethe-b1-study-plan'
import './goethe-b1.css'

const historyKey = (id:string) => 'goethe-b1-hoeren-full-v1-' + id
const checksKey = (id:string) => 'goethe-b1-daily-checks-v1-' + id
function readJSON(key:string):unknown {try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}}
function todayKey():string {const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function attachB1StudyPlan(section:HTMLElement,profileId:string):void {
 const area=document.createElement('section')
 area.className='goethe-study-plan'
 const history=readJSON(historyKey(profileId))
 const attempts:Array<FullAttempt>=Array.isArray(history)?history.filter((v):v is FullAttempt=>!!v&&typeof v==='object'):[]
 const checked=readJSON(checksKey(profileId))
 const days:Record<string,boolean>=checked&&typeof checked==='object'&&!Array.isArray(checked)?checked as Record<string,boolean>:{}
 const recent=attempts[attempts.length-1]
 const summary=listeningProgress(attempts)
 const complete=Boolean(days[todayKey()])
 area.innerHTML=`<div class="goethe-plan-head">
    <h3>Hören wiederholen</h3>
    <p>Die Hörübungen bleiben zum Wiederholen verfügbar. Im Dashboard findest du die nächsten Übungen für Lesen und Schreiben.</p>
    <label class="goethe-plan-check"><input type="checkbox" data-b1-done ${complete?'checked':''}> Ich habe heute meine Hörübung gemacht.</label>
    ${recent&&typeof recent.percent==='number'?`<p>Latest full practice: <strong>${recent.percent}%</strong> · Goal: 80%.</p>`:'<p>Try a full practice to start tracking your scores.</p>'}
    ${summary.attemptCount? `<section class="goethe-result"><h4>Hörfortschritt</h4><p>${summary.attemptCount} Durchgänge · ${summary.setCount} unterschiedliche Übungssätze</p><p>Teil 1: ${summary.byPartPercent[0]} % · Teil 2: ${summary.byPartPercent[1]} % · Teil 3: ${summary.byPartPercent[2]} % · Teil 4: ${summary.byPartPercent[3]} %</p><p><strong>Weiter üben: Teil ${summary.weakestPart}</strong> (Durchschnitt über bisherige Durchgänge).</p></section>`:''}
  </div>`
 section.appendChild(area)
 area.querySelector<HTMLInputElement>('[data-b1-done]')?.addEventListener('change',ev=>{
  days[todayKey()]=(ev.target as HTMLInputElement).checked
  try{localStorage.setItem(checksKey(profileId),JSON.stringify(days))}catch{ /* optional storage */ }
 })
}
