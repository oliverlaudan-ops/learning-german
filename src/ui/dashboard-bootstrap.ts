import './dashboard.css'
import './lesson.css'
import './placement-test.css'
import { vocabulary } from '../data/vocabulary'
import { getLevels } from '../data/lessons'
import { getDueSrsWords } from '../srs/srs'
import { renderDashboard } from './dashboard'
import { bindB1DashboardPlan } from './b1-dashboard-plan'
import { renderLearnExperience } from './lesson-ui'
import { renderPlacementTest } from './placement-test'
import { __getProfile, registerShowTabHook } from './ui'
import { disposeListeningLesson } from './listening-lesson'
import { getLessonContent } from '../data/lesson-content'
import { attachGoetheB1Entry } from './goethe-b1'
import { renderPronunciation } from './pronunciation'
import { renderAdverbWorkshop } from './adverb-workshop'
import { renderGoetheB1Reading } from './goethe-b1-reading'
import { renderGoetheB1Speaking } from './goethe-b1-speaking'
import { disposeGoetheB1Writing, renderGoetheB1Writing } from './goethe-b1-writing'

const levels = getLevels()
const listeningOnlyChapterIds = new Set(['b1-ch1'])
const guidedChapters = levels.flatMap(level => level.chapters).filter(chapter => getLessonContent(chapter.id) || listeningOnlyChapterIds.has(chapter.id))

function showTab(tabName: string): void {
  (window as unknown as { showTab: (tabName: string) => void }).showTab(tabName)
}

function refreshDashboard(): void {
  const target = document.getElementById('dashboard-tab')
  if (!target) return
  const profile = __getProfile()
  const dueCount = getDueSrsWords(vocabulary, profile.srsState).length
  target.innerHTML = renderDashboard({ profile, levels, vocabulary, dueCount })
  bindB1DashboardPlan(target, profile.id, tab => {
    showTab(tab)
    const heading = document.querySelector<HTMLElement>(`#${tab}-tab h2`)
    if (heading) {
      heading.tabIndex = -1
      heading.focus()
    }
  })

  target.querySelectorAll<HTMLElement>('[data-dashboard-action="review"]').forEach((button) => {
    button.addEventListener('click', () => showTab('review'))
  })
  target.querySelectorAll<HTMLElement>('[data-dashboard-action="placement"]').forEach((button) => {
    button.addEventListener('click', () => {
      refreshPlacement()
      showTab('learn')
    })
  })
  target.querySelectorAll<HTMLElement>('[data-dashboard-action="retake-placement"]').forEach((button) => {
    button.addEventListener('click', () => {
      refreshPlacement()
      showTab('learn')
    })
  })
  target.querySelectorAll<HTMLElement>('[data-dashboard-action="refresher"]').forEach((button) => {
    const chapterId = button.dataset.chapterId
    if (!chapterId) return
    button.addEventListener('click', () => {
      refreshLearn(chapterId)
      showTab('learn')
    })
  })
  target.querySelectorAll<HTMLElement>('[data-dashboard-action="continue"]').forEach((button) => {
    button.addEventListener('click', () => {
      const chapterId = button.dataset.chapterId
      if (chapterId) {
        refreshLearn(chapterId)
        showTab('learn')
      } else {
        showTab('review')
      }
    })
  })
  target.querySelectorAll<HTMLElement>('[data-dashboard-level]').forEach((button) => {
    button.addEventListener('click', () => showTab('learn'))
  })
}

/** The Goethe B1 preparation has a dedicated primary navigation tab. */
function refreshExam(): void {
  const target = document.getElementById('exam-tab')
  if (!target) return
  target.replaceChildren()
  attachGoetheB1Entry(target, __getProfile().id)
}

function refreshLearn(chapterId?: string): void {
  const target = document.getElementById('learn-tab')
  if (!target) return
  delete target.dataset.placement
  if (chapterId) target.dataset.lessonId = chapterId
  else if (!target.dataset.lessonId) delete target.dataset.lessonId
  renderLearnExperience(target, guidedChapters)
}

function refreshPlacement(): void {
  const target = document.getElementById('learn-tab')
  if (!target) return
  delete target.dataset.lessonId
  target.dataset.placement = 'true'
  renderPlacementTest(target)
}

export function enhanceDashboard(): void {
  refreshDashboard()
  refreshLearn()
  refreshExam()
  renderPronunciation(document.getElementById('pronunciation-tab'))

  // Unregister any previous hook so calling enhanceDashboard() twice (HMR,
  // future refactor, double-invoked main entry) does not stack listeners.
  if (unregisterShowTabHook) unregisterShowTabHook()
  unregisterShowTabHook = registerShowTabHook((tabName) => {
    disposeListeningLesson()
    disposeGoetheB1Writing()
    if (tabName === 'dashboard') refreshDashboard()
    else if (tabName === 'exam') refreshExam()
    else if (tabName === 'adverbs') renderAdverbWorkshop()
    else if (tabName === 'speaking') renderGoetheB1Speaking()
    else if (tabName === 'writing') renderGoetheB1Writing(__getProfile().id)
    else if (tabName === 'reading') renderGoetheB1Reading(__getProfile().id)
    else if (tabName === 'pronunciation') renderPronunciation(document.getElementById('pronunciation-tab'))
    else if (tabName === 'learn') {
      const learnTarget = document.getElementById('learn-tab')
      if (learnTarget?.dataset.placement === 'true') renderPlacementTest(learnTarget)
      else refreshLearn()
    }
  })

  // profile-select: tear down the previous listener before attaching a new
  // one, otherwise repeated enhanceDashboard() calls would stack listeners.
  const profileSelect = document.querySelector('.profile-select')
  if (profileSelect) {
    if (profileSelectListener) profileSelect.removeEventListener('change', profileSelectListener)
    profileSelectListener = () => {
      window.setTimeout(() => {
        refreshDashboard()
        refreshLearn()
        refreshExam()
      }, 0)
    }
    profileSelect.addEventListener('change', profileSelectListener)
  }
}

let unregisterShowTabHook: (() => void) | undefined
let profileSelectListener: (() => void) | undefined
