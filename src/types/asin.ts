export interface AsinLibraryItem {
  id?: number
  asin: string
  tag?: string
  times: number
  todo?: number
  doing?: number
  done?: number
  remark?: string
  create_time?: number
  update_time?: number
}

export interface AsinDetail {
  id?: number
  asin: string
  name: string
  price?: number
  score?: number
  reviews?: number
  big_rank?: number
  small_rank?: number
  sold_by?: string
  is_aws_sold?: boolean
  is_prime?: boolean
  fba?: boolean
  tag?: string
  remark?: string
  status?: 0 | 1
  create_time?: number
  update_time?: number
}

export interface ListAsinDetailsParams {
  asin?: string
  tag?: string
  status?: 0 | 1
  limit?: number
  page?: number
}

export interface ListAsinDetailsResult {
  asin: AsinDetail[]
  total: number
}

export interface ListAsinLibraryParams {
  tag?: string
  limit?: number
  page?: number
}

export interface ListAsinLibraryResult {
  asin: AsinLibraryItem[]
  total: number
}
