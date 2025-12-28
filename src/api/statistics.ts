import request from './index'

export interface StatisticsData {
  category_total?: number
  asin_total?: number
  category_today?: number
  asin_today?: number
  category_success_rate?: number
  asin_success_rate?: number
  active_tasks?: number
}

export interface TrendData {
  date: string
  category_count: number
  asin_count: number
}

// 统计 API
export const statisticsApi = {
  // 获取概览统计
  getOverview: () =>
    request.get<StatisticsData>('/v1/aws/statistics/overview'),

  // 获取趋势数据
  getTrend: (days: number = 7) =>
    request.get<TrendData[]>('/v1/aws/statistics/trend', { params: { days } }),

  // 获取类目统计
  getCategoryStats: (params: { page?: number; size?: number }) =>
    request.get('/v1/aws/statistics/category', { params }),

  // 获取 ASIN 统计
  getAsinStats: (params: { page?: number; size?: number }) =>
    request.get('/v1/aws/statistics/asin', { params })
}
