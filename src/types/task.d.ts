export interface CategoryTask {
  id: number
  name: string
  link: string
  type: number  // 1: BestSellers, 2: Brand Store
  open: number
  catch_detail: number
  page_num: number
  order_num: number
  tag: string
  remark: string
  status: number
  create_time: number
  update_time: number
  last_catch_time: number
  todo?: string
  doing?: string
  done?: string
}

export interface AsinTask {
  id: number
  name: string
  asin: string
  open: number
  order_num: number
  tag: string
  remark: string
  status: number
  create_time: number
  update_time: number
  last_catch_time: number
  todo?: string
  doing?: string
  done?: string
}
