import { http } from "@/lib/request";

export interface LoginParams {
  loginName: string;
  password: string | null;
  captchaCode: string;
  captchaUuid: string;
  loginDevice: number;
}

export interface CaptchaResponse {
  captchaUuid: string;
  captchaText: string;
  captchaBase64Image: string;
  expireSeconds: number;
}

export interface LoginResponse {
  employeeId: number; // 员工id
  userType: string; // 用户类型
  loginName: string; // 登录账号
  actualName: string; // 员工名称
  avatar: string; // 头像
  gender: number; // 性别
  phone: string; // 手机号码
  departmentId: number; // 部门id
  departmentName: string; // 部门名称
  positionId: number; // 职务级别id
  email: string; // 邮箱
  disabledFlag: boolean; // 是否禁用
  administratorFlag: boolean; // 是否为超级管理员
  remark: string; // 备注
  ip: string; // 请求ip地址
  userAgent: string; // 请求user-agent设备
  token: string; // 令牌
  menuList: Menu[]; // 菜单列表
  needUpdatePwdFlag: boolean; // 是否需要修改密码
  lastLoginIp: string; // 上次登录ip
  lastLoginIpRegion: string; // 上次登录ip区域
  lastLoginUserAgent: string; // 上次登录user-agent设备
  lastLoginTime: string; // 上次登录时间
  userName: string; // 用户名
  userId: number; // 用户id
}

export interface Menu {
  menuName: string; // 菜单名称
  menuType: number; // 菜单类型
  parentId: number; // 父菜单id
  sort: number; // 排序
  path: string; // 路由
  component: string; // 组件
  frameFlag: boolean; // 是否为iframe
  frameUrl: string; // iframeurl
  cacheFlag: boolean; // 是否缓存
  visibleFlag: boolean; // 是否可见
  disabledFlag: boolean; // 是否禁用
  permsType: number; // 权限类型
  webPerms: string; // web权限
  apiPerms: string; // api权限
  icon: string; // 图标
  contextMenuId: number; // 上下文菜单id
  menuId: number; // 菜单id
  createTime: string; // 创建时间
  createUserId: number; // 创建用户id
  updateTime: string; // 更新时间
  updateUserId: number; // 更新用户id
}

/**
 * 获取验证码
 * @returns
 */
export const getCaptcha = () => {
  return http.get<CaptchaResponse>("/login/getCaptcha");
};

/**
 * 用户登录
 * @param params
 * @returns
 */
export const login = (params: LoginParams) => {
  return http.post<LoginResponse>("/login", params);
};
