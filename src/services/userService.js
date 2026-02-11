const INITIAL_USERS = [
  {
    id: 1,
    name: '山田太郎',
    email: 'yamada@example.com',
    role: '管理者',
    lastLogin: '2026-02-10T14:30:00',
  },
  {
    id: 2,
    name: '佐藤花子',
    email: 'sato@example.com',
    role: '一般',
    lastLogin: '2026-02-09T10:15:00',
  },
  {
    id: 3,
    name: '鈴木一郎',
    email: 'suzuki@example.com',
    role: '一般',
    lastLogin: '2026-02-08T16:45:00',
  },
  {
    id: 4,
    name: '田中美咲',
    email: 'tanaka@example.com',
    role: '管理者',
    lastLogin: '2026-02-10T09:20:00',
  },
  {
    id: 5,
    name: '高橋健',
    email: 'takahashi@example.com',
    role: '一般',
    lastLogin: '2026-02-07T13:00:00',
  },
  {
    id: 6,
    name: '伊藤愛',
    email: 'ito@example.com',
    role: '一般',
    lastLogin: '2026-02-10T11:30:00',
  },
  {
    id: 7,
    name: '渡辺大輔',
    email: 'watanabe@example.com',
    role: '一般',
    lastLogin: '2026-02-06T15:10:00',
  },
  {
    id: 8,
    name: '中村由美',
    email: 'nakamura@example.com',
    role: '管理者',
    lastLogin: '2026-02-10T08:00:00',
  },
]

export function fetchUsers() {
  return Promise.resolve(INITIAL_USERS.map(u => ({ ...u })))
}

export function inviteUser(payload) {
  const user = {
    id: Date.now(),
    name: payload.name,
    email: payload.email,
    role: payload.role,
    lastLogin: null,
  }
  return Promise.resolve(user)
}

export function deleteUser(userId) {
  return Promise.resolve({ success: true, userId })
}
