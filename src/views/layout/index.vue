
<template>
  <div class="home-container">
    <!-- 顶部导航栏 -->
    <el-header class="header">
      <div class="header-left">
        <span class="app-title">登录测试系统</span>
      </div>
      
      <div class="header-right">
        <!-- 情况一：已登录状态 -->
        <template v-if="useStore.userInfo.token">
          <span class="user-name">欢迎，{{ useStore.userInfo.username }}</span>
          <el-button 
            type="danger" 
            plain 
            size="small" 
            :icon="SwitchButton"
            @click="handleLogout"
          >
            退出登录
          </el-button>
        </template>

        <!-- 情况二：未登录状态 -->
        <template v-else>
          <span class="user-name">游客，请先登录</span>
          <el-button 
            type="primary" 
            size="small" 
            :icon="Right"
            @click="goLogin"
          >
            立即登录
          </el-button>
        </template>
      </div>
    </el-header>

    <!-- 主要内容区域 -->
    <el-main class="main">
      
      <!-- 情况一：已登录展示的内容 -->
      <el-card v-if="useStore.userInfo.token" class="welcome-card shadow-card">
        <template #header>
          <div class="card-header">
            <span>🎉 欢迎回来</span>
          </div>
        </template>
        <div class="content">
          <h3>登录校验测试成功！</h3>
          <p>您现在可以访问系统内部资源。</p>
          <el-descriptions title="当前个人信息" :column="1" border>
            <el-descriptions-item label="用户账号">{{ useStore.userInfo.username }}</el-descriptions-item>
            <el-descriptions-item label="登录状态">
              <el-tag size="small" type="success">已登录</el-tag>
            </el-descriptions-item>
          </el-descriptions>
        </div>
      </el-card>

      <!-- 情况二：未登录展示的内容 -->
      <el-card v-else class="welcome-card empty-card">
        <div class="empty-content">
          <el-empty description="您尚未登录，无法查看详细信息">
            <el-button type="primary" size="large" @click="goLogin">去登录</el-button>
          </el-empty>
        </div>
      </el-card>

    </el-main>
  </div>
</template>
<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { SwitchButton,  Right } from '@element-plus/icons-vue'
import { useUserStore ,useLoginParams} from '@/stores/User'
import { onMounted } from 'vue'

const useStore = useUserStore()
const loginParamsStore = useLoginParams()
const router = useRouter()

// 退出登录逻辑
const handleLogout = () => {
  ElMessageBox.confirm(
    '您确定要退出当前登录状态吗？',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  )
    .then(() => {
      // 清除 Pinia 中的用户信息
      useStore.clearUserInfo() 
      ElMessage.success('已安全退出登录') 
    })
    .catch(() => {})
}

// 跳转登录页
const goLogin = () => {
  router.push('/login')
}
onMounted(async () => {
  loginParamsStore.getLoginParams()
})
</script>

<style scoped>
/* 容器全屏占满 */
.home-container {
  min-height: 100vh;
  background-color: #f0f2f5;
}

/* 顶部样式 */
.header {
  background-color: #ffffff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 0 20px;
  height: 60px;
}

.app-title {
  font-size: 20px;
  font-weight: bold;
  color: #409eff;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-name {
  font-size: 14px;
  color: #606266;
}

/* 主体区域 */
.main {
  padding: 40px;
  display: flex;
  justify-content: center;
}

.welcome-card {
  width: 100%;
  max-width: 800px;
  transition: all 0.3s;
}

.shadow-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
}

.card-header {
  font-weight: bold;
}

.content h3 {
  color: #303133;
  margin-top: 0;
}

.content p {
  color: #606266;
  margin-bottom: 30px;
}

.empty-content {
  padding: 40px 0;
}
</style>