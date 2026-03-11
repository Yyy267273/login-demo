import {defineStore} from 'pinia'
import {ref} from 'vue'
import { loginAPI,getLoginParamsAPI, registerAPI } from '@/apis/User'
import type {UserInfoItem ,LoginParams,registerParams} from '@/types'

export const useUserStore=defineStore('user',() =>{
  //1.定义管理用户数据的state
  const userInfo = ref<UserInfoItem>({ username: '', password: '', token: '' })
  //2.定义获取接口数据的action函数
  const getUserInfo = async({ username, password }: { username: string; password: string }) => {
    const res = await loginAPI({ username, password })
    userInfo.value = {
      password,
      username,
      token: res.data.token
    }
  }

  //退出时清除用户信息的action
  const clearUserInfo = () => {
    userInfo.value = { username: '', password: '', token: '' }
  }
  //3.以对象的格式把state和action返回
  return {
    userInfo,
    getUserInfo,
    clearUserInfo
  }
},
{
  persist: true
})
export const useLoginParams = defineStore('loginParams',() =>{
  const loginParamsList = ref<LoginParams>({id:'',uid:'',username:'',email:'',mobile:'',nickname:'',avatar:'',lastLoginTime:'',createTime:''})
  const getLoginParams = async() => {
    const res = await getLoginParamsAPI()
    loginParamsList.value = res.data
  } 
  return {
    loginParamsList,
    getLoginParams
  }
})

export const useRegisterParams = defineStore('registerParams',() =>{
  const registerParams = ref<registerParams>({ username: '', password: '', email: '', mobile: '', nickname: '' })

  //此处更新注册参数的函数，利用ts语法使其参数可选
  const setRegisterField = (payload: Partial<registerParams>) => {
    registerParams.value = { ...registerParams.value, ...payload }//相当于把payload中有的字段赋值给registerParams.value，payload中没有的字段保持原值不变
  }

  const clearRegisterParams = () => {
    registerParams.value = { username: '', password: '', email: '', mobile: '', nickname: '' }
  }

  const register = async () => {
    const res = await registerAPI(registerParams.value)
    return res
  }

  return {
    registerParams,
    setRegisterField,
    clearRegisterParams,
    register
  }
})