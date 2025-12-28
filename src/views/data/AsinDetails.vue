<template>
  <div class="asin-details">
    <el-card>
      <template #header>
        <span>ASIN 详情</span>
      </template>

      <!-- 搜索表单 -->
      <el-form :inline="true" class="search-form">
        <el-form-item label="ASIN">
          <el-input v-model="searchForm.asin" placeholder="ASIN" clearable />
        </el-form-item>
        <el-form-item label="标签">
          <el-input v-model="searchForm.tag" placeholder="标签" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <el-table :data="asinList" v-loading="loading" stripe>
        <el-table-column prop="asin" label="ASIN" width="140">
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
        <el-table-column prop="name" label="商品名称" width="200" />
        <el-table-column prop="price" label="价格" width="100">
          <template #default="{ row }">
            ${{ row.price?.toFixed(2) || '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="score" label="评分" width="100" />
        <el-table-column prop="reviews" label="评论数" width="100" />
        <el-table-column label="排名" width="120">
          <template #default="{ row }">
            <div>大类: {{ row.big_rank || '-' }}</div>
            <div>小类: {{ row.small_rank || '-' }}</div>
          </template>
        </el-table-column>
        <el-table-column label="属性" width="150">
          <template #default="{ row }">
            <el-tag v-if="row.is_aws_sold" type="success" size="small">自营</el-tag>
            <el-tag v-if="row.is_prime" type="warning" size="small">Prime</el-tag>
            <el-tag v-if="row.fba" type="info" size="small">FBA</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="tag" label="标签" width="100" />
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button size="small" @click="showDetail(row)">详情</el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.pageSize"
        :total="pagination.total"
        @current-change="loadAsinDetails"
        layout="total, sizes, prev, pager, next, jumper"
      />
    </el-card>

    <!-- 详情弹窗 -->
    <el-dialog v-model="detailVisible" title="ASIN 详情" width="800px">
      <el-descriptions :column="2" border v-if="currentAsin">
        <el-descriptions-item label="ASIN">{{ currentAsin.asin }}</el-descriptions-item>
        <el-descriptions-item label="商品名称">{{ currentAsin.name }}</el-descriptions-item>
        <el-descriptions-item label="价格">${{ currentAsin.price?.toFixed(2) || '-' }}</el-descriptions-item>
        <el-descriptions-item label="评分">{{ currentAsin.score || '-' }}</el-descriptions-item>
        <el-descriptions-item label="评论数">{{ currentAsin.reviews || '-' }}</el-descriptions-item>
        <el-descriptions-item label="大类排名">{{ currentAsin.big_rank || '-' }}</el-descriptions-item>
        <el-descriptions-item label="小类排名">{{ currentAsin.small_rank || '-' }}</el-descriptions-item>
        <el-descriptions-item label="卖家">{{ currentAsin.sold_by || '-' }}</el-descriptions-item>
        <el-descriptions-item label="标签">{{ currentAsin.tag || '-' }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ currentAsin.remark || '-' }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import api from '@/api'
import type { AsinDetail } from '@/types/asin'

const loading = ref(false)
const asinList = ref<AsinDetail[]>([])
const detailVisible = ref(false)
const currentAsin = ref<AsinDetail | null>(null)

const searchForm = reactive({
  asin: '',
  tag: '',
  status: 0
})

const pagination = reactive({
  page: 1,
  pageSize: 20,
  total: 0
})

async function loadAsinDetails() {
  loading.value = true
  try {
    const result = await api.post('/v1/aws/asin/detail/list', {
      ...searchForm,
      limit: pagination.pageSize,
      page: pagination.page
    })
    asinList.value = result.data?.asin || []
    pagination.total = result.data?.total || 0
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  pagination.page = 1
  loadAsinDetails()
}

function handleReset() {
  searchForm.asin = ''
  searchForm.tag = ''
  handleSearch()
}

function showDetail(asin: AsinDetail) {
  currentAsin.value = asin
  detailVisible.value = true
}

onMounted(() => {
  loadAsinDetails()
})
</script>

<style scoped lang="scss">
.asin-details {
  .search-form {
    margin-bottom: 20px;
  }

  .el-pagination {
    margin-top: 20px;
  }
}
</style>
