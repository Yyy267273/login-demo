import request from "@/utils/http";
import type { registerParams } from "@/types";
export const loginAPI =({ username, password }: { username: string; password: string }) => {
  return request({
    url:'/users/login',
    method:'post',
    data:{
      username,
      password
    }
  })
}
export const getLoginParamsAPI =() => {
  return request({
    url:'/users',
    method:'get',
  })}

export const registerAPI = (data: registerParams) => {
  return request({
    url:'/users/register',
    method:'post',
    data
  })
}