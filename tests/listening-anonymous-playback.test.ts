import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  disposeDoctorListeningLesson,
  renderConsultationListeningLesson,
  renderDoctorListeningLesson,
  renderHousingListeningLesson,
} from '../src/ui/doctor-listening-lesson'

class TestUtterance {
  onstart?: () => void
  onend?: () => void

  constructor(readonly text: string) {}
}

afterEach(() => {
  disposeDoctorListeningLesson()
  vi.unstubAllGlobals()
})

describe('personal names in listening exercises', () => {
  it.each([
    ['doctor appointment', renderDoctorListeningLesson],
    ['consultation', renderConsultationListeningLesson],
    ['housing search', renderHousingListeningLesson],
  ] as const)('plays the fictional name in the %s dialogue', (_, renderLesson) => {
    const spoken: string[] = []
    vi.stubGlobal('SpeechSynthesisUtterance', TestUtterance)
    vi.stubGlobal('speechSynthesis', {
      getVoices: () => [],
      cancel: () => {},
      speak: (utterance: TestUtterance) => {
        spoken.push(utterance.text)
        utterance.onstart?.()
        utterance.onend?.()
      },
    })
    const target = document.createElement('div')
    renderLesson(target, () => {})
    target.querySelector<HTMLButtonElement>('[data-play-dialogue]')!.click()
    expect(spoken.length).toBeGreaterThan(10)
    expect(spoken.join(' ')).toContain('Berger')
  })
})
