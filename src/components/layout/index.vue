<template>
  <el-container class="layout-container">
    <el-header class="layout-header">
      <AppHeader />
    </el-header>
    <el-container class="layout-body">
      <el-aside width="200px" class="layout-aside">
        <AppSidebar />
      </el-aside>
      <el-main class="layout-main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import AppHeader from './AppHeader.vue'
import AppSidebar from './AppSidebar.vue'
</script>

<style scoped lang="scss">
.layout-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.layout-header {
  height: 60px;
  padding: 0;
  background: #fff;
  border-bottom: 1px solid #e8e8e8;
  flex-shrink: 0;
}

.layout-body {
  flex: 1;
  overflow: hidden;
}

.layout-aside {
  background: #fff;
  border-right: 1px solid #e8e8e8;
  overflow-y: auto;
  flex-shrink: 0;
}

.layout-main {
  background: #f5f5f5;
  padding: 20px;
  overflow-y: auto;
}

// 确保所有容器正确显示
:deep(.el-container),
:deep(.el-header),
:deep(.el-aside),
:deep(.el-main) {
  margin: 0;
  box-sizing: border-box;
}
</style>
