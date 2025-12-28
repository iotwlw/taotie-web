import request from './index'

export interface UserListParams {
  page?: number
  size?: number
  keyword?: string
  status?: number
}

export interface CreateUserParams {
  username: string
  password: string
  email: string
  group_id: number
  status: number
}

export interface UpdateUserParams {
  id: number
  username?: string
  password?: string
  email?: string
  group_id?: number
  status?: number
}

export interface GroupListParams {
  page?: number
  size?: number
  keyword?: string
}

export interface CreateGroupParams {
  name: string
  describe: string
  resource_ids: number[]
}

export interface UpdateGroupParams {
  id: number
  name?: string
  describe?: string
  resource_ids?: number[]
}

export interface ResourceListParams {
  page?: number
  size?: number
  keyword?: string
}

export interface CreateResourceParams {
  name: string
  url: string
  describe: string
}

export interface UpdateResourceParams {
  id: number
  name?: string
  url?: string
  describe?: string
}

export interface FileListParams {
  page?: number
  size?: number
  keyword?: string
}

// 用户管理 API
export const userApi = {
  // 获取用户列表
  getList: (params: UserListParams) =>
    request.get('/v1/user/list', { params }),

  // 获取用户详情
  getDetail: (id: number) =>
    request.get(`/v1/user/${id}`),

  // 创建用户
  create: (data: CreateUserParams) =>
    request.post('/v1/user/add', data),

  // 更新用户
  update: (data: UpdateUserParams) =>
    request.post('/v1/user/update', data),

  // 删除用户
  delete: (id: number) =>
    request.post('/v1/user/delete', { id })
}

// 用户组管理 API
export const groupApi = {
  // 获取用户组列表
  getList: (params: GroupListParams) =>
    request.get('/v1/group/list', { params }),

  // 获取用户组详情
  getDetail: (id: number) =>
    request.get(`/v1/group/${id}`),

  // 创建用户组
  create: (data: CreateGroupParams) =>
    request.post('/v1/group/add', data),

  // 更新用户组
  update: (data: UpdateGroupParams) =>
    request.post('/v1/group/update', data),

  // 删除用户组
  delete: (id: number) =>
    request.post('/v1/group/delete', { id })
}

// 资源管理 API
export const resourceApi = {
  // 获取资源列表
  getList: (params: ResourceListParams) =>
    request.get('/v1/resource/list', { params }),

  // 获取资源详情
  getDetail: (id: number) =>
    request.get(`/v1/resource/${id}`),

  // 创建资源
  create: (data: CreateResourceParams) =>
    request.post('/v1/resource/add', data),

  // 更新资源
  update: (data: UpdateResourceParams) =>
    request.post('/v1/resource/update', data),

  // 删除资源
  delete: (id: number) =>
    request.post('/v1/resource/delete', { id })
}

// 文件管理 API
export const fileApi = {
  // 获取文件列表
  getList: (params: FileListParams) =>
    request.get('/v1/file/list', { params }),

  // 上传文件
  upload: (file: File, onProgress?: (percent: number) => void) => {
    const formData = new FormData()
    formData.append('file', file)
    return request.post('/v1/file/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total)
          onProgress(percent)
        }
      }
    })
  },

  // 删除文件
  delete: (id: number) =>
    request.post('/v1/file/delete', { id })
}
