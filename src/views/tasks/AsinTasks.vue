<template>
  <div class="asin-tasks">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>ASIN 任务管理</span>
          <el-button type="primary" @click="showAddDialog">添加任务</el-button>
        </div>
      </template>

      <el-table :data="tasks" v-loading="loading" stripe>
        <el-table-column prop="name" label="任务名称" />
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
        <el-table-column prop="tag" label="标签" width="100" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'danger' : 'success'">
              {{ row.status === 1 ? '已删除' : '正常' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="启用" width="80">
          <template #default="{ row }">
            <el-switch
              :model-value="row.open === 1"
              @change="toggleOpen(row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="最近采集" width="160">
          <template #default="{ row }">
            {{ formatTime(row.last_catch_time) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button size="small" @click="runTask(row.asin)">运行</el-button>
            <el-button size="small" @click="showEditDialog(row)">编辑</el-button>
            <el-button size="small" type="danger" @click="deleteTask(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 添加/编辑弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑任务' : '添加任务'"
      width="500px"
    >
      <el-form :model="form" label-width="100px">
        <el-form-item label="任务名称">
          <el-input v-model="form.name" placeholder="请输入任务名称" />
        </el-form-item>
        <el-form-item label="ASIN">
          <el-input v-model="form.asin" placeholder="例如: B08N5WRWNW" />
        </el-form-item>
        <el-form-item label="标签">
          <el-input v-model="form.tag" placeholder="用于筛选" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.remark" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="启用">
          <el-switch v-model="form.open" :active-value="1" :inactive-value="0" />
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
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { taskApi } from '@/api/task'
import type { AsinTask } from '@/types/task'

const loading = ref(false)
const tasks = ref<AsinTask[]>([])
const dialogVisible = ref(false)
const isEdit = ref(false)

const form = reactive<Partial<AsinTask>>({
  name: '',
  asin: '',
  order_num: 0,
  tag: '',
  remark: '',
  open: 1
})

async function loadTasks() {
  loading.value = true
  try {
    const result = await taskApi.listAsinTasks({ status: 0, open: -1 })
    tasks.value = result.data?.task || []
  } finally {
    loading.value = false
  }
}

function showAddDialog() {
  isEdit.value = false
  Object.assign(form, {
    name: '',
    asin: '',
    order_num: 0,
    tag: '',
    remark: '',
    open: 1
  })
  dialogVisible.value = true
}

function showEditDialog(task: AsinTask) {
  isEdit.value = true
  Object.assign(form, task)
  dialogVisible.value = true
}

async function handleSubmit() {
  try {
    if (isEdit.value && form.id) {
      await taskApi.updateAsinTask(form)
      ElMessage.success('更新成功')
    } else {
      await taskApi.addAsinTask(form)
      ElMessage.success('添加成功')
    }
    dialogVisible.value = false
    loadTasks()
  } catch (error) {
    // Error handled
  }
}

async function runTask(asin: string) {
  try {
    await taskApi.runAsinTask(asin)
    ElMessage.success('任务已启动')
  } catch (error) {
    // Error handled
  }
}

async function toggleOpen(task: AsinTask) {
  try {
    await taskApi.updateAsinTask({ id: task.id, open: task.open === 1 ? 0 : 1 })
    ElMessage.success('状态已更新')
    loadTasks()
  } catch (error) {
    // Error handled
  }
}

async function deleteTask(id: number | undefined) {
  if (id === undefined) return
  await ElMessageBox.confirm('确定要删除此任务吗？', '提示', {
    type: 'warning'
  })
  try {
    await taskApi.updateAsinTask({ id, status: 1 })
    ElMessage.success('删除成功')
    loadTasks()
  } catch (error) {
    // Error handled or cancelled
  }
}

function formatTime(timestamp: number | undefined) {
  if (!timestamp) return '-'
  return new Date(timestamp * 1000).toLocaleString('zh-CN')
}

onMounted(() => {
  loadTasks()
})
</script>

<style scoped lang="scss">
.asin-tasks {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
