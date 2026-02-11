import { ref } from 'vue'

const INITIAL_SESSIONS = [
  { id: 1, title: '製品仕様について', date: '2026-02-08', messageCount: 4 },
  { id: 2, title: '安全衛生規則の確認', date: '2026-02-09', messageCount: 2 },
  { id: 3, title: '新規プロジェクト計画', date: '2026-02-10', messageCount: 2 },
  { id: 4, title: 'システム移行計画の相談', date: '2026-02-10', messageCount: 0 },
]

export function useChatSessions() {
  // state
  const sessions = ref(INITIAL_SESSIONS.map(s => ({ ...s })))
  const currentSessionId = ref(1)

  // methods
  function createSession() {
    const newId = Math.max(...sessions.value.map(s => s.id)) + 1
    const newSession = {
      id: newId,
      title: `新規チャット`,
      date: new Date().toISOString().split('T')[0],
      messageCount: 0,
    }
    sessions.value.unshift(newSession)
    currentSessionId.value = newId
    return newSession
  }

  function switchSession(id) {
    const session = sessions.value.find(s => s.id === id)
    if (!session) return false
    currentSessionId.value = id
    return true
  }

  function deleteSession(id) {
    if (sessions.value.length <= 1) return false
    const index = sessions.value.findIndex(s => s.id === id)
    if (index === -1) return false
    sessions.value.splice(index, 1)
    if (currentSessionId.value === id) {
      currentSessionId.value = sessions.value[0].id
    }
    return true
  }

  function renameSession(id, title) {
    const session = sessions.value.find(s => s.id === id)
    if (!session) return false
    session.title = title
    return true
  }

  function updateMessageCount(id, count) {
    const session = sessions.value.find(s => s.id === id)
    if (session) session.messageCount = count
  }

  return {
    sessions,
    currentSessionId,
    createSession,
    switchSession,
    deleteSession,
    renameSession,
    updateMessageCount,
  }
}
