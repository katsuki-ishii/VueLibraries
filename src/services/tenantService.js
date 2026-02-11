const INITIAL_TENANTS = [
  {
    id: 1,
    tenantName: '本社テナント',
    siteName: '東京本社',
    userCount: 25,
    createdAt: '2025-01-15',
    status: '有効',
  },
  {
    id: 2,
    tenantName: '大阪支社',
    siteName: '大阪事業所',
    userCount: 18,
    createdAt: '2025-02-01',
    status: '有効',
  },
  {
    id: 3,
    tenantName: '名古屋工場',
    siteName: '名古屋製造拠点',
    userCount: 42,
    createdAt: '2025-03-10',
    status: '有効',
  },
  {
    id: 4,
    tenantName: '福岡営業所',
    siteName: '福岡支店',
    userCount: 12,
    createdAt: '2025-04-05',
    status: '無効',
  },
]

export function fetchTenants() {
  return Promise.resolve(INITIAL_TENANTS.map(t => ({ ...t })))
}

export function createTenant(payload) {
  const tenant = {
    id: Date.now(),
    tenantName: payload.tenantName,
    siteName: payload.siteName,
    userCount: 0,
    createdAt: new Date().toISOString().split('T')[0],
    status: '有効',
  }
  return Promise.resolve(tenant)
}

export function switchTenant(tenantId) {
  return Promise.resolve({ success: true, tenantId })
}
