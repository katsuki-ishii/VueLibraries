const MOCK_DATA = [
  {
    id: 1,
    name: '製品仕様書_v2.3.pdf',
    type: 'ファイル',
    size: '2.4 MB',
    date: '2026-02-08 10:30',
    status: '完了'
  },
  {
    id: 2,
    name: '売上データ_2025Q4.xlsx',
    type: 'ファイル',
    size: '1.8 MB',
    date: '2026-02-07 14:20',
    status: '完了'
  },
  {
    id: 3,
    name: 'セキュリティポリシー',
    type: '手動',
    size: '12 KB',
    date: '2026-02-06 09:15',
    status: '処理中'
  },
  {
    id: 4,
    name: '顧客リスト.csv',
    type: 'ファイル',
    size: '850 KB',
    date: '2026-02-05 16:45',
    status: '完了'
  },
  {
    id: 5,
    name: '障害報告_20260204.txt',
    type: 'ファイル',
    size: '45 KB',
    date: '2026-02-04 11:00',
    status: 'エラー'
  },
  {
    id: 6,
    name: '年間計画書_2026',
    type: '手動',
    size: '8 KB',
    date: '2026-02-03 13:30',
    status: '完了'
  },
  {
    id: 7,
    name: '研修資料_新人向け.pdf',
    type: 'ファイル',
    size: '5.2 MB',
    date: '2026-02-02 15:20',
    status: '完了'
  }
]

export const CATEGORIES = [
  '技術文書',
  '業務マニュアル',
  '会議資料',
  '報告書',
  'その他'
]

export function fetchData() {
  return Promise.resolve([...MOCK_DATA])
}

export function uploadFile(fileData) {
  return Promise.resolve(fileData)
}

export function deleteData(id) {
  return Promise.resolve({ id })
}
