<template>
  <div class="groups-page">
    <el-card class="search-card">
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="关键词">
          <el-input v-model="searchForm.keyword" placeholder="用户组名称" clearable />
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
          <span>用户组列表</span>
          <el-button type="primary" @click="handleAdd">新增用户组</el-button>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" border stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="用户组名称" width="200" />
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
      width="600px"
      @close="handleDialogClose"
    >
      <el-form :model="formData" :rules="formRules" ref="formRef" label-width="80px">
        <el-form-item label="名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入用户组名称" />
        </el-form-item>
        <el-form-item label="描述" prop="describe">
          <el-input v-model="formData.describe" type="textarea" :rows="3" placeholder="请输入描述" />
        </el-form-item>
        <el-form-item label="权限资源" prop="resource_ids">
          <el-select
            v-model="formData.resource_ids"
            multiple
            placeholder="请选择权限资源"
            style="width: 100%"
          >
            <el-option
              v-for="resource in resourceOptions"
              :key="resource.id"
              :label="resource.name"
              :value="resource.id"
            />
          </el-select>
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
import { groupApi, resourceApi, type CreateGroupParams, type UpdateGroupParams } from '@/api/system'

interface GroupItem {
  id: number
  name: string
  describe: string
  resource_ids: number[]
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

const tableData = ref<GroupItem[]>([])
const loading = ref(false)

const dialogVisible = ref(false)
const isEdit = ref(false)
const dialogTitle = computed(() => isEdit.value ? '编辑用户组' : '新增用户组')
const formRef = ref<FormInstance>()

const formData = reactive({
  id: 0,
  name: '',
  describe: '',
  resource_ids: [] as number[]
})

const formRules: FormRules = {
  name: [{ required: true, message: '请输入用户组名称', trigger: 'blur' }],
  describe: [{ required: true, message: '请输入描述', trigger: 'blur' }],
  resource_ids: [{ required: true, message: '请选择权限资源', trigger: 'change' }]
}

const resourceOptions = ref<{ id: number; name: string }[]>([])

const fetchList = async () => {
  loading.value = true
  try {
    const res = await groupApi.getList({
      page: pagination.page,
      size: pagination.size,
      keyword: searchForm.keyword
    })
    tableData.value = res.data?.groups || []
    pagination.total = res.data?.total || 0
  } catch (error) {
    // Error already handled
  } finally {
    loading.value = false
  }
}

const fetchResources = async () => {
  try {
    const res = await resourceApi.getList({ page: 1, size: 1000 })
    resourceOptions.value = res.data?.resources || []
  } catch (error) {
    // Error already handled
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

const handleEdit = (row: GroupItem) => {
  isEdit.value = true
  formData.id = row.id
  formData.name = row.name
  formData.describe = row.describe
  formData.resource_ids = row.resource_ids || []
  dialogVisible.value = true
}

const handleDelete = (row: GroupItem) => {
  ElMessageBox.confirm('确定要删除该用户组吗？', '提示', {
    type: 'warning'
  }).then(async () => {
    try {
      const res = await groupApi.delete(row.id)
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
        const data: UpdateGroupParams = {
          id: formData.id,
          name: formData.name,
          describe: formData.describe,
          resource_ids: formData.resource_ids
        }
        const res = await groupApi.update(data)
        if (res.flag) {
          ElMessage.success('更新成功')
          dialogVisible.value = false
          fetchList()
        }
      } else {
        const data: CreateGroupParams = {
          name: formData.name,
          describe: formData.describe,
          resource_ids: formData.resource_ids
        }
        const res = await groupApi.create(data)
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
  formData.describe = ''
  formData.resource_ids = []
}

onMounted(() => {
  fetchList()
  fetchResources()
})
</script>

<style scoped>
.groups-page {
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
