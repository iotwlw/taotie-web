export interface ApiResponse<T = any> {
  flag: boolean
  code?: number
  data?: T
  error?: {
    id: number
    msg: string
  }
}

export interface PageResult {
  limit: number
  total: number
  page: number
  total_pages: number
}

export interface PageData<T> extends PageResult {
  list?: T[]
}
