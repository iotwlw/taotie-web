import { ElMessage } from 'element-plus'

/**
 * API响应类型
 */
export interface ApiResponse<T = any> {
  flag: boolean
  data?: T
  error?: {
    id: number
    msg: string
  }
}

/**
 * 处理API响应
 * @param response API响应对象
 * @param showMessage 是否显示错误消息
 * @returns 成功时返回data，失败时返回null
 */
export function handleResponse<T = any>(
  response: ApiResponse<T>,
  showMessage = true
): T | null {
  if (response.flag) {
    return response.data ?? (null as unknown as T)
  } else {
    if (showMessage) {
      ElMessage.error(response.error?.msg || '请求失败')
    }
    return null
  }
}

/**
 * 异步处理API响应
 * @param promise API请求Promise
 * @param showMessage 是否显示错误消息
 * @returns 成功时返回data，失败时返回null
 */
export async function handleAsyncResponse<T = any>(
  promise: Promise<ApiResponse<T>>,
  showMessage = true
): Promise<T | null> {
  try {
    const response = await promise
    return handleResponse<T>(response, showMessage)
  } catch (error) {
    // 网络错误等已在拦截器中处理
    return null
  }
}

/**
 * 检查响应是否成功
 */
export function isSuccess(response: ApiResponse): boolean {
  return response.flag === true
}

/**
 * 获取错误消息
 */
export function getErrorMessage(response: ApiResponse): string {
  return response.error?.msg || '请求失败'
}
