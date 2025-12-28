<template>
  <el-menu
    :default-active="activeMenu"
    :default-openeds="['tasks', 'data', 'admin']"
    class="sidebar-menu"
    router
  >
    <el-menu-item index="/dashboard">
      <el-icon><Odometer /></el-icon>
      <span>仪表盘</span>
    </el-menu-item>

    <el-sub-menu index="tasks">
      <template #title>
        <el-icon><List /></el-icon>
        <span>任务管理</span>
      </template>
      <el-menu-item index="/tasks/category">类目任务</el-menu-item>
      <el-menu-item index="/tasks/asin">ASIN 任务</el-menu-item>
    </el-sub-menu>

    <el-sub-menu index="data">
      <template #title>
        <el-icon><DataLine /></el-icon>
        <span>数据中心</span>
      </template>
      <el-menu-item index="/data/asin-library">ASIN 库</el-menu-item>
      <el-menu-item index="/data/asin-details">ASIN 详情</el-menu-item>
    </el-sub-menu>

    <el-menu-item index="/statistics">
      <el-icon><TrendCharts /></el-icon>
      <span>统计分析</span>
    </el-menu-item>

    <el-sub-menu index="admin" v-if="authStore.isAdmin">
      <template #title>
        <el-icon><Setting /></el-icon>
        <span>系统管理</span>
      </template>
      <el-menu-item index="/admin/users">用户管理</el-menu-item>
      <el-menu-item index="/admin/groups">用户组管理</el-menu-item>
      <el-menu-item index="/admin/resources">资源管理</el-menu-item>
      <el-menu-item index="/admin/files">文件管理</el-menu-item>
    </el-sub-menu>
  </el-menu>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import {
  Odometer, List, DataLine, TrendCharts, Setting
} from '@element-plus/icons-vue'

const route = useRoute()
const authStore = useAuthStore()

const activeMenu = computed(() => route.path)
</script>

<style scoped lang="scss">
.sidebar-menu {
  height: 100%;
  border-right: none;

  // 确保所有子菜单始终展开
  :deep(.el-sub-menu__title) {
    // 保持默认行为，允许用户手动折叠/展开
  }
}
</style>
