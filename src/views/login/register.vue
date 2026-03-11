<template>
	<div class="login-wrapper">
		<el-card class="login-card">
			<template #header>
				<div class="login-header">
					<h2>用户注册</h2>
					<p>创建一个新账号</p>
				</div>
			</template>

			<el-form ref="formRef" :model="form" :rules="rules" size="large">
				<el-form-item prop="username">
					<el-input v-model="form.username" placeholder="用户名" :prefix-icon="User" clearable />
				</el-form-item>

				<el-form-item prop="email">
					<el-input v-model="form.email" placeholder="邮箱" clearable />
				</el-form-item>

				<el-form-item prop="mobile">
					<el-input v-model="form.mobile" placeholder="手机号（可选）" clearable />
				</el-form-item>

				<el-form-item prop="nickname">
					<el-input v-model="form.nickname" placeholder="昵称（可选）" clearable />
				</el-form-item>

				<el-form-item prop="password">
					<el-input v-model="form.password" type="password" placeholder="密码" :prefix-icon="Lock" show-password />
				</el-form-item>

				<el-form-item prop="confirmPassword">
					<el-input v-model="form.confirmPassword" type="password" placeholder="确认密码" show-password />
				</el-form-item>

				<div class="tool-bar">
					<el-form-item prop="agree">
						<el-checkbox v-model="form.agree">我已阅读并同意服务条款</el-checkbox>
					</el-form-item>
				</div>

				<el-button type="primary" class="login-btn" @click="doRegister">立即注册</el-button>

				<div class="register-link">
					已有账号？<el-link type="primary" :underline="false" @click="router.push('/login')">去登录</el-link>
				</div>
			</el-form>
		</el-card>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { useRegisterParams } from '@/stores/User'

const router = useRouter()
const RegisterParams = useRegisterParams()

//表单数据
const form = ref({
	username: '',
	email: '',
	mobile: '',
	nickname: '',
	password: '',
	confirmPassword: '',
	agree: true
})

//验证规则
const rules: Record<string, any> = {
	username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
	email: [
		{ required: true, message: '请输入邮箱', trigger: 'blur' },
		{ type: 'email', message: '邮箱格式不正确', trigger: ['blur', 'change'] }
	],
	password: [
		{ required: true, message: '请输入密码', trigger: 'blur' },
		{ min: 6, max: 14, message: '密码长度必须在6到14个字符之间', trigger: 'blur' }
	],
	confirmPassword: [
		{ required: true, message: '请再次输入密码', trigger: 'blur' },
		{
			validator: (rule: any, value: string, callback: (err?: Error) => void) => {
				if (value === form.value.password) callback()
				else callback(new Error('两次输入的密码不一致'))
			},
			trigger: 'blur'
		}
	],
	agree: [
		{
			validator: (rule: any, value: boolean, callback: (err?: Error) => void) => {
				if (value) callback()
				else callback(new Error('请同意服务条款'))
			}
		}
	]
}
//表单引用
const formRef: Ref<FormInstance | null> = ref(null)
//注册逻辑
const doRegister = () => {
  //表单有数据才验证
	if (!formRef.value) return

	formRef.value.validate(async (valid: boolean) => {
    //表单数据有效才继续注册流程
		if (!valid) return
		try {
			// 将表单数据放入 store 并调用注册 action
			RegisterParams.setRegisterField({
				username: form.value.username,
				password: form.value.password,
				email: form.value.email,
				mobile: form.value.mobile,
				nickname: form.value.nickname
			})
      await RegisterParams.register()
			ElMessage.success( '注册成功，请登录')
			RegisterParams.clearRegisterParams()
			router.push('/login')
		}
		catch (err: any) {
			ElMessage.error( '注册失败')
		}
	})
}
</script>

<style scoped>
.login-wrapper {
	display: flex;
	justify-content: center;
	align-items: center;
	width: 100vw;
	height: 100vh;
	background-color: #f5f7fa;
}
.login-card {
	width: 420px;
	border-radius: 12px;
	box-shadow: 0 8px 20px rgba(0,0,0,0.1);
}
.login-header { text-align: center }
.login-header h2 { margin: 0; font-size: 24px }
.tool-bar { display: flex; align-items: center; margin-bottom: 18px }
.login-btn { width: 100%; font-size: 16px }
.register-link { margin-top: 16px; text-align: center }
</style>