export interface AsinLibraryItem {
  id: number
  asin: string
  tag: string
  remark: string
  times: number
  create_time: number
  update_time: number
  todo?: string
  doing?: string
  done?: string
}

export interface AsinDetail {
  id: number
  category_task_id: number
  category_task_type: number
  small_rank: number
  is_detail: number
  name: string
  asin: string
  big_rank: number
  img: string
  price: number
  score: number
  fba: number
  is_aws_sold: number
  sold_by: string
  sold_by_id: string
  is_prime: number
  describe: string
  rank_detail: string
  create_time: number
  update_time: number
  status: number
  tag: string
  reviews: number
  remark: string
}
