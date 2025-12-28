export interface AsinTask {
  id?: number
  name: string
  asin: string
  order_num: number
  tag?: string
  remark?: string
  open: 0 | 1
  status: 0 | 1
  last_catch_time?: number
  create_time?: number
  update_time?: number
}

export interface ListAsinTasksParams {
  status?: 0 | 1
  open?: 0 | 1
  tag?: string
  limit?: number
  page?: number
}

export interface ListAsinTasksResult {
  list: AsinTask[]
  total: number
}
