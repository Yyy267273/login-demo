

<template>
  <div class="login-wrapper">
    <el-card class="login-card">
      <!-- 标题区域 -->
      <template #header>
        <div class="login-header">
          <h2>系统登录</h2>
          <p>请输入您的账号和密码</p>
        </div>
      </template>

      <!-- 表单区域 -->
      <el-form ref="formRef" :model="form" :rules="rules" size="large">
        <el-form-item prop="username">
          <el-input 
            v-model="form.username" 
            placeholder="用户名 " 
            :prefix-icon="User"
            clearable
          />
        </el-form-item>

        <el-form-item prop="password">
          <el-input 
            v-model="form.password" 
            type="password" 
            placeholder="密码" 
            :prefix-icon="Lock"
            show-password
          />
        </el-form-item>

        <div class="tool-bar">
          <el-form-item prop="agree">
            <el-checkbox v-model="form.agree">我已同意隐私条款和服务条款</el-checkbox>
          </el-form-item>
          <el-link type="primary" :underline="false">忘记密码？</el-link>
        </div>

        <el-button 
          type="primary" 
          class="login-btn" 
          @click="doLogin"
        >
          立即登录
        </el-button>

        <div class="register-link">
          还没有账号？<el-link type="primary" :underline="false" @click="router.push('/register')">立即注册</el-link>
        </div>
      </el-form>
    </el-card>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import {useRouter} from 'vue-router'
import { useUserStore } from '@/stores/User'
const useStore=useUserStore()
// 1. 定义表单数据
const form = ref<{ username: string; password: string; agree: boolean }>({
  username: '',
  password: '',
  agree: true
})

// 2. 登录按钮逻辑
const rules: Record<string, any> = {
  username:[
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password:[
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 14, message: '密码长度必须在6到14个字符之间', trigger: 'blur' }
  ],
  agree:[
    {
      validator: (rule: any, value: boolean, callback: (err?: Error) => void) => {
        if (value) {
          callback()
        }
        else {
          callback(new Error('请同意用户协议'))
        }
      }
  }]
}
//3.获取form实例做统一校验
const formRef: Ref<FormInstance | null> = ref(null)
const router=useRouter()
// 如果本地已有 token，说明已登录，直接跳回首页
onMounted(() => {
  if(useStore.userInfo.token) {
    ElMessage.success('您已登录，正在跳转首页...')
    router.replace('/')

  }
})
const doLogin = () => {
  // 解构赋值
  const { username, password } = form.value
  // 调用实例方法，先做空值检查
  if (!formRef.value) return

  formRef.value.validate(async (valid: boolean) => {
    // valid: 所有表单都通过校验才为 true
    console.log(valid)
    if (valid) {
      await useStore.getUserInfo({ username, password })
      // 1.提示用户登录成功
      ElMessage({ type: 'success', message: '登录成功' })
      // 2.跳转首页
      router.replace({ path: '/' })
    }
  })
}
</script>
<style scoped>
/* 页面背景 */
.login-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100vw;
  height: 100vh;
  background-color: #f5f7fa; /* 浅灰色背景 */
  /* 或者使用渐变色背景 */
  /* background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); */
}

/* 登录卡片样式 */
.login-card {
  width: 400px;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

/* 头部样式 */
.login-header {
  text-align: center;
}

.login-header h2 {
  margin: 0;
  font-size: 24px;
  color: #303133;
}

.login-header p {
  margin: 10px 0 0;
  font-size: 14px;
  color: #909399;
}

/* 工具栏（记住我+忘记密码） */
.tool-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  font-size: 16px;
  letter-spacing: 2px;
  font-weight: bold;
}

/* 底部注册链接 */
.register-link {
  margin-top: 20px;
  text-align: center;
  font-size: 14px;
  color: #606266;
}
</style>