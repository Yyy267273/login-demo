
export interface UserInfoItem {
  password: string;
  username: string;
  token: string;
}
export interface LoginParams {
  id:String;
  uid:String;
  username:String;
  email:String;
  mobile:String;
  nickname:String;
  avatar:String;
  lastLoginTime:String;
  createTime:String;
}
export interface registerParams {
  username: string;
  password: string;
  email: string;
  mobile: string;
  nickname: string;
}