export interface UserInfo {
  id: number
  name: string
  nick_name: string
  email: string
  gender: number
  describe: string
  head_photo: string
  create_time: number
  update_time: number
  activate_time: number
  login_time: number
  login_ip: string
  status: number
  group_id: number
  vip: number
}

export interface LoginParams {
  user_name: string
  pass_wd: string
}
