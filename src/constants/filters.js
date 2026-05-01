export const FILTERS = Object.freeze({
  ALL: 'all',
  ACTIVE: 'active',
  DONE: 'done',
})

export const FILTER_LABELS = Object.freeze({
  [FILTERS.ALL]: 'ทั้งหมด',
  [FILTERS.ACTIVE]: 'ค้างอยู่',
  [FILTERS.DONE]: 'เสร็จแล้ว',
})

export const FILTER_LIST = [FILTERS.ALL, FILTERS.ACTIVE, FILTERS.DONE]
