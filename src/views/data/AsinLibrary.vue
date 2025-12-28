<template>
  <div class="asin-library">
    <el-card>
      <template #header>
        <span>ASIN 库</span>
      </template>

      <el-table :data="asinList" v-loading="loading" stripe>
        <el-table-column prop="asin" label="ASIN" width="150">
          <template #default="{ row }">
            <el-link
              :href="`https://www.amazon.com/dp/${row.asin}`"
              target="_blank"
              type="primary"
            >
              {{ row.asin }}
            </el-link>
          </template>
        </el-table-column>
        <el-table-column prop="tag" label="标签" width="120" />
        <el-table-column prop="times" label="出现次数" width="100" />
        <el-table-column label="队列状态" width="200">
          <template #default="{ row }">
            <el-tag v-if="row.todo" type="info" size="small">待处理: {{ row.todo }}</el-tag>
            <el-tag v-if="row.doing" type="warning" size="small">处理中: {{ row.doing }}</el-tag>
            <el-tag v-if="row.done" type="success" size="small">已完成: {{ row.done }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" />
      </el-table>

      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.pageSize"
        :total="pagination.total"
        @current-change="loadAsinLibrary"
        layout="total, sizes, prev, pager, next, jumper"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import api from '@/api'
import type { AsinLibraryItem } from '@/types/asin'

const loading = ref(false)
const asinList = ref<AsinLibraryItem[]>([])

const pagination = reactive({
  page: 1,
  pageSize: 20,
  total: 0
})

async function loadAsinLibrary() {
  loading.value = true
  try {
    const result = await api.post('/v1/aws/asin/lib/list', {
      limit: pagination.pageSize,
      page: pagination.page
    })
    asinList.value = result.data?.asin || []
    pagination.total = result.data?.total || 0
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadAsinLibrary()
})
</script>

<style scoped lang="scss">
.asin-library {
  .el-pagination {
    margin-top: 20px;
  }
}
</style>
