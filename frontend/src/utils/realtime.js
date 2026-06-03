const COURSE_UPDATES_KEY = 'lms-course-updates'
const COURSE_CHANNEL_NAME = 'lms-course-channel'

const getCourseChannel = () => {
  if (typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') return null
  if (!window.__lmsCourseChannel) {
    window.__lmsCourseChannel = new BroadcastChannel(COURSE_CHANNEL_NAME)
  }
  return window.__lmsCourseChannel
}

export const notifyCourseDataChanged = () => {
  const timestamp = Date.now().toString()

  try {
    localStorage.setItem(COURSE_UPDATES_KEY, timestamp)
  } catch {
    // ignore storage failures
  }

  const channel = getCourseChannel()
  if (channel) {
    channel.postMessage({ type: 'courses-changed', timestamp })
  }
}

export const subscribeToCourseDataChanges = (callback) => {
  if (typeof window === 'undefined') return () => {}

  const handleStorage = (event) => {
    if (event.key === COURSE_UPDATES_KEY) {
      callback()
    }
  }

  const handleFocus = () => callback()
  const handleVisibility = () => {
    if (document.visibilityState === 'visible') {
      callback()
    }
  }

  window.addEventListener('storage', handleStorage)
  window.addEventListener('focus', handleFocus)
  document.addEventListener('visibilitychange', handleVisibility)

  const channel = getCourseChannel()
  const handleMessage = (event) => {
    if (event?.data?.type === 'courses-changed') {
      callback()
    }
  }

  if (channel) {
    channel.addEventListener('message', handleMessage)
  }

  return () => {
    window.removeEventListener('storage', handleStorage)
    window.removeEventListener('focus', handleFocus)
    document.removeEventListener('visibilitychange', handleVisibility)
    if (channel) {
      channel.removeEventListener('message', handleMessage)
    }
  }
}
