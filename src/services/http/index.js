// HTTP client placeholder
// 将来的にaxios等のHTTPクライアントをここに設定
// 現在はモック段階のため未実装

export const httpClient = {
  get: (url) => Promise.resolve({ data: {} }),
  post: (url, data) => Promise.resolve({ data: {} }),
  put: (url, data) => Promise.resolve({ data: {} }),
  delete: (url) => Promise.resolve({ data: {} }),
}

export default httpClient
