<template>
  <div class="resources-page">
    <el-card class="search-card">
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="关键词">
          <el-input v-model="searchForm.keyword" placeholder="资源名称/URL" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="table-card">
      <template #header>
        <div class="card-header">
          <span>资源列表</span>
          <el-button type="primary" @click="handleAdd">新增资源</el-button>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" border stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="资源名称" width="200" />
        <el-table-column prop="url" label="资源URL" show-overflow-tooltip />
        <el-table-column prop="describe" label="描述" show-overflow-tooltip />
        <el-table-column prop="created_at" label="创建时间" width="180" />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link @click="handleEdit(row)">编辑</el-button>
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

    <!-- 新增/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
      @close="handleDialogClose"
    >
      <el-form :model="formData" :rules="formRules" ref="formRef" label-width="80px">
        <el-form-item label="资源名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入资源名称" />
        </el-form-item>
        <el-form-item label="资源URL" prop="url">
          <el-input v-model="formData.url" placeholder="请输入资源URL，如：/v1/user/list" />
        </el-form-item>
        <el-form-item label="描述" prop="describe">
          <el-input v-model="formData.describe" type="textarea" :rows="3" placeholder="请输入描述" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { resourceApi, type CreateResourceParams, type UpdateResourceParams } from '@/api/system'

interface ResourceItem {
  id: number
  name: string
  url: string
  describe: string
  created_at: string
}

const searchForm = reactive({
  keyword: ''
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const tableData = ref<ResourceItem[]>([])
const loading = ref(false)

const dialogVisible = ref(false)
const isEdit = ref(false)
const dialogTitle = computed(() => isEdit.value ? '编辑资源' : '新增资源')
const formRef = ref<FormInstance>()

const formData = reactive({
  id: 0,
  name: '',
  url: '',
  describe: ''
})

const formRules: FormRules = {
  name: [{ required: true, message: '请输入资源名称', trigger: 'blur' }],
  url: [{ required: true, message: '请输入资源URL', trigger: 'blur' }],
  describe: [{ required: true, message: '请输入描述', trigger: 'blur' }]
}

const fetchList = async () => {
  loading.value = true
  try {
    const res = await resourceApi.getList({
      page: pagination.page,
      size: pagination.size,
      keyword: searchForm.keyword
    })
    tableData.value = res.data?.resources || []
    pagination.total = res.data?.total || 0
  } catch (error) {
    // Error already handled
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.page = 1
  fetchList()
}

const handleReset = () => {
  searchForm.keyword = ''
  handleSearch()
}

const handleAdd = () => {
  isEdit.value = false
  dialogVisible.value = true
}

const handleEdit = (row: ResourceItem) => {
  isEdit.value = true
  formData.id = row.id
  formData.name = row.name
  formData.url = row.url
  formData.describe = row.describe
  dialogVisible.value = true
}

const handleDelete = (row: ResourceItem) => {
  ElMessageBox.confirm('确定要删除该资源吗？', '提示', {
    type: 'warning'
  }).then(async () => {
    try {
      const res = await resourceApi.delete(row.id)
      if (res.flag) {
        ElMessage.success('删除成功')
        fetchList()
      }
    } catch (error) {
      ElMessage.error('删除失败')
    }
  })
}

const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    try {
      if (isEdit.value) {
        const data: UpdateResourceParams = {
          id: formData.id,
          name: formData.name,
          url: formData.url,
          describe: formData.describe
        }
        const res = await resourceApi.update(data)
        if (res.flag) {
          ElMessage.success('更新成功')
          dialogVisible.value = false
          fetchList()
        }
      } else {
        const data: CreateResourceParams = {
          name: formData.name,
          url: formData.url,
          describe: formData.describe
        }
        const res = await resourceApi.create(data)
        if (res.flag) {
          ElMessage.success('创建成功')
          dialogVisible.value = false
          fetchList()
        }
      }
    } catch (error) {
      ElMessage.error(isEdit.value ? '更新失败' : '创建失败')
    }
  })
}

const handleDialogClose = () => {
  formRef.value?.resetFields()
  formData.id = 0
  formData.name = ''
  formData.url = ''
  formData.describe = ''
}

onMounted(() => {
  fetchList()
})
</script>

<style scoped>
.resources-page {
  padding: 20px;
}

.search-card {
  margin-bottom: 20px;
}

.search-form {
  display: flex;
  flex-wrap: wrap;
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
</style>
