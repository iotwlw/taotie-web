<template>
  <div class="statistics">
    <el-card>
      <template #header>
        <span>统计分析</span>
      </template>

      <el-table :data="statistics" v-loading="loading" stripe>
        <el-table-column prop="today" label="日期" width="120" />
        <el-table-column label="类型" width="120">
          <template #default="{ row }">
            <el-tag :type="row.type === 1 ? 'primary' : row.type === 2 ? 'success' : 'warning'">
              {{ row.type === 1 ? 'IP统计' : row.type === 2 ? '类目统计' : 'ASIN统计' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="名称" />
        <el-table-column prop="times" label="次数" width="100" />
        <el-table-column label="更新时间" width="160">
          <template #default="{ row }">
            {{ formatTime(row.update_time) }}
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.pageSize"
        :total="pagination.total"
        @current-change="loadStatistics"
        layout="total, sizes, prev, pager, next, jumper"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import api from '@/api'

interface StatisticsItem {
  today: string
  type: 1 | 2 | 3
  name: string
  times: number
  update_time: number
}

const loading = ref(false)
const statistics = ref<StatisticsItem[]>([])

const pagination = reactive({
  page: 1,
  pageSize: 20,
  total: 0
})

async function loadStatistics() {
  loading.value = true
  try {
    const result = await api.post('/v1/aws/statistics/list', {
      limit: pagination.pageSize,
      page: pagination.page
    })
    statistics.value = result.data?.statistics || []
    pagination.total = result.data?.total || 0
  } finally {
    loading.value = false
  }
}

function formatTime(timestamp: number) {
  if (!timestamp) return '-'
  return new Date(timestamp * 1000).toLocaleString('zh-CN')
}

onMounted(() => {
  loadStatistics()
})
</script>

<style scoped lang="scss">
.statistics {
  .el-pagination {
    margin-top: 20px;
  }
}
</style>
