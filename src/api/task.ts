import api from './index'
import type { CategoryTask, AsinTask } from '@/types/task'

export const taskApi = {
  // 类目任务
  addCategoryTask: (data: Partial<CategoryTask>) =>
    api.post('/v1/aws/task/category/add', data),

  updateCategoryTask: (data: Partial<CategoryTask>) =>
    api.post('/v1/aws/task/category/update', data),

  listCategoryTasks: (params: any) =>
    api.post('/v1/aws/task/category/list', params),

  runCategoryTask: (id: number) =>
    api.post('/v1/aws/task/category/run', { id }),

  // ASIN 任务
  addAsinTask: (data: Partial<AsinTask>) =>
    api.post('/v1/aws/task/asin/add', data),

  updateAsinTask: (data: Partial<AsinTask>) =>
    api.post('/v1/aws/task/asin/update', data),

  listAsinTasks: (params: any) =>
    api.post('/v1/aws/task/asin/list', params),

  runAsinTask: (asin: string) =>
    api.post('/v1/aws/task/asin/run', { asin })
}
