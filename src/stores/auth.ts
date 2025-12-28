import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { UserInfo } from '@/types/user'
import { authApi } from '@/api/auth'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('taotie_token'))
  const user = ref<UserInfo | null>(null)

  const isAuthenticated = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.id === 1)

  function setToken(newToken: string) {
    token.value = newToken
    localStorage.setItem('taotie_token', newToken)
  }

  function setUser(userInfo: UserInfo) {
    user.value = userInfo
  }

  async function login(username: string, password: string) {
    const response = await authApi.login({ user_name: username, pass_wd: password })
    // response is { flag: true, data: "token" }
    setToken(response.data)
    await fetchUserInfo()
  }

  async function fetchUserInfo() {
    const response = await authApi.getUserInfo()
    // response is { flag: true, data: UserInfo }
    setUser(response.data)
  }

  function logout() {
    localStorage.removeItem('taotie_token')
    token.value = null
    user.value = null
  }

  return {
    token,
    user,
    isAuthenticated,
    isAdmin,
    setToken,
    setUser,
    login,
    fetchUserInfo,
    logout
  }
})
