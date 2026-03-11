//axios基础封装
import axios from "axios";
import { ElMessage } from 'element-plus'
import { useUserStore } from "@/stores/User";
import router from "@/router";
const httpInstance =axios.create({
  baseURL:'http://localhost:8081/api',
  timeout:5000
})

//拦截器
//axios请求拦截器
httpInstance.interceptors.request.use(config=>{
  //1获取token
  const userStore=useUserStore()
  const token=userStore.userInfo.token
  console.log(token)
  if(token){
    config.headers.Authorization=`Bearer ${token}`
  }
  return config
},e=>Promise.reject(e)
)

//axios响应拦截器
httpInstance.interceptors.response.use(response=>{
  return response.data
},e=>{
  const userStore=useUserStore()
  ElMessage({
    type:'warning',
    message:e.response.status
  })
  //401Tkoen处理
  //1.清除本地数据
  
  //2.跳转到登录页
  if(e.response.status===401){
    ElMessage.warning('登录状态已过期，请重新登陆')
    userStore.clearUserInfo() 
    router.replace('/login')
}
})
export default httpInstance

//import.meta.env.VITE_API_BASE_URL
//VITE_API_BASE_URL=http://localhost:8081/api
//http://pcapi-xiaotuxian-front-devtest.itheima.net/