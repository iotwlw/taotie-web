<template>
  <div class="dashboard">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card class="stat-card">
          <el-statistic title="今日采集" :value="statistics.todayCategory" />
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <el-statistic title="类目任务" :value="statistics.categoryTasks" />
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <el-statistic title="ASIN 任务" :value="statistics.asinTasks" />
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <el-statistic title="ASIN 总数" :value="statistics.totalAsins" />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { taskApi } from '@/api/task'

const statistics = ref({
  todayCategory: 0,
  categoryTasks: 0,
  asinTasks: 0,
  totalAsins: 0
})

onMounted(async () => {
  // 获取统计数据
  try {
    const categoryResult = await taskApi.listCategoryTasks({ page_num: -1, type: -1, status: 0, limit: 1 })
    statistics.value.categoryTasks = categoryResult.data?.total || 0

    const asinResult = await taskApi.listAsinTasks({ status: 0, open: -1 })
    statistics.value.asinTasks = asinResult.data?.total || 0
  } catch (error) {
    // Error already handled
  }
})
</script>

<style scoped lang="scss">
.dashboard {
  .stat-card {
    :deep(.el-statistic__head) {
      font-size: 14px;
      color: #666;
    }
    :deep(.el-statistic__content) {
      font-size: 28px;
      font-weight: 600;
    }
  }
}
</style>
