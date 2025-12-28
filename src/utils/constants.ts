export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export const TASK_TYPE = {
  BEST_SELLERS: 1,
  BRAND_STORE: 2
}

export const TASK_STATUS = {
  NORMAL: 0,
  DELETED: 1
}

export const USER_STATUS = {
  INACTIVE: 0,
  NORMAL: 1,
  BLACKLIST: 2
}
