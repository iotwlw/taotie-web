<template>
  <div class="files-page">
    <el-card class="upload-card">
      <el-upload
        class="upload-area"
        drag
        :action="uploadUrl"
        :headers="uploadHeaders"
        :on-success="handleUploadSuccess"
        :on-error="handleUploadError"
        :on-progress="handleUploadProgress"
        :before-upload="beforeUpload"
        multiple
      >
        <el-icon class="el-icon--upload"><upload-filled /></el-icon>
        <div class="el-upload__text">
          拖拽文件到此处或 <em>点击上传</em>
        </div>
        <template #tip>
          <div class="el-upload__tip">
            支持多文件上传，单个文件不超过10MB
          </div>
        </template>
      </el-upload>
    </el-card>

    <el-card class="table-card">
      <template #header>
        <div class="card-header">
          <span>文件列表</span>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" border stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="文件名" show-overflow-tooltip />
        <el-table-column prop="size" label="文件大小" width="120">
          <template #default="{ row }">
            {{ formatFileSize(row.size) }}
          </template>
        </el-table-column>
        <el-table-column prop="url" label="文件URL" show-overflow-tooltip />
        <el-table-column prop="created_at" label="上传时间" width="180" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link @click="handlePreview(row)">预览</el-button>
            <el-button type="primary" size="small" link @click="handleCopyUrl(row)">复制链接</el-button>
            <el-button type="danger" size="small" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.size"
        :total="pagination.total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        @current-change="fetchList"
        @size-change="fetchList"
      />
    </el-card>

    <!-- 图片预览对话框 -->
    <el-dialog v-model="previewVisible" title="图片预览" width="600px">
      <img :src="previewUrl" style="width: 100%" />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { UploadFilled } from '@element-plus/icons-vue'
import { fileApi } from '@/api/system'
import { useAuthStore } from '@/stores/auth'
import { API_BASE_URL } from '@/utils/constants'

interface FileItem {
  id: number
  name: string
  size: number
  url: string
  created_at: string
}

const authStore = useAuthStore()

const searchForm = reactive({
  keyword: ''
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const tableData = ref<FileItem[]>([])
const loading = ref(false)

const previewVisible = ref(false)
const previewUrl = ref('')

const uploadUrl = computed(() => `${API_BASE_URL}/v1/file/upload`)
const uploadHeaders = computed(() => ({
  Auth: authStore.token || ''
}))

const fetchList = async () => {
  loading.value = true
  try {
    const res = await fileApi.getList({
      page: pagination.page,
      size: pagination.size,
      keyword: searchForm.keyword
    })
    tableData.value = res.data?.files || []
    pagination.total = res.data?.total || 0
  } catch (error) {
    // Error already handled
  } finally {
    loading.value = false
  }
}

const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

const beforeUpload = (file: File) => {
  const isLt10M = file.size / 1024 / 1024 < 10
  if (!isLt10M) {
    ElMessage.error('文件大小不能超过10MB')
  }
  return isLt10M
}

const handleUploadSuccess = (response: any) => {
  if (response.flag) {
    ElMessage.success('上传成功')
    fetchList()
  } else {
    ElMessage.error(response.error?.msg || '上传失败')
  }
}

const handleUploadError = () => {
  ElMessage.error('上传失败')
}

const handleUploadProgress = (evt: any) => {
  console.log('上传进度:', evt.percent)
}

const handlePreview = (row: FileItem) => {
  if (row.url.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
    previewUrl.value = row.url
    previewVisible.value = true
  } else {
    window.open(row.url, '_blank')
  }
}

const handleCopyUrl = (row: FileItem) => {
  navigator.clipboard.writeText(row.url).then(() => {
    ElMessage.success('链接已复制到剪贴板')
  }).catch(() => {
    ElMessage.error('复制失败')
  })
}

const handleDelete = (row: FileItem) => {
  ElMessageBox.confirm('确定要删除该文件吗？', '提示', {
    type: 'warning'
  }).then(async () => {
    try {
      const res = await fileApi.delete(row.id)
      if (res.flag) {
        ElMessage.success('删除成功')
        fetchList()
      }
    } catch (error) {
      ElMessage.error('删除失败')
    }
  })
}

onMounted(() => {
  fetchList()
})
</script>

<style scoped>
.files-page {
  padding: 20px;
}

.upload-card {
  margin-bottom: 20px;
}

.upload-area {
  width: 100%;
}

.table-card {
  min-height: 400px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.el-pagination {
  margin-top: 20px;
  justify-content: flex-end;
}

:deep(.el-upload-dragger) {
  width: 100%;
  min-height: 150px;
}
</style>
