import { tokenManager } from "@/lib/tokenManager";
import { Menu } from "@/apis/auth";
import { create } from "zustand";

export interface UserInfo {
  token: string;
  //员工id
  employeeId: number | null;
  // 头像
  avatar: string;
  //登录名
  loginName: string;
  //姓名
  actualName: string;
  //手机号
  phone: string;
  //部门id
  departmentId: number | null;
  //部门名词
  departmentName: string;
  //是否需要修改密码
  needUpdatePwdFlag: boolean;
  //是否为超级管理员
  administratorFlag: boolean;
  //上次登录ip
  lastLoginIp: string;
  //上次登录ip地区
  lastLoginIpRegion: string;
  //上次登录 设备
  lastLoginUserAgent: string;
  //上次登录时间
  lastLoginTime: string;
  //左侧菜单树形结构
  menuTree: Menu[];
  //存在页面路由的菜单集合
  menuRouterList: string[];
  //是否完成menuRouter初始化
  menuRouterInitFlag: boolean;
  //父类菜单集合
  menuParentIdListMap: Map<string, string>;
  // 功能点集合
  pointsList: string[];
  // 标签页
  tagNav: string | null;
  // 缓存
  keepAliveIncludes: string[];
  // 未读消息数量
  unreadMessageCount: number;
  // 待办工作数
  toBeDoneCount: number;
  // 流程审批待办数
  flowableTodoCount: number;
}

export interface UserStore extends UserInfo {
  //设置token
  setToken: (token: string) => void;

  //设置用户信息
  setUserInfo: (userInfo: Partial<UserInfo>) => void;

  //设置刷新token
  setRefreshToken: (token: string) => void;

  //移除token
  removeToken: () => void;
}

const useUserStore = create<UserStore>((set) => ({
  token: "",
  //员工id
  employeeId: null,
  // 头像
  avatar: "",
  //登录名
  loginName: "",
  //姓名
  actualName: "",
  //手机号
  phone: "",
  //部门id
  departmentId: null,
  //部门名词
  departmentName: "",
  //是否需要修改密码
  needUpdatePwdFlag: false,
  //是否为超级管理员
  administratorFlag: true,
  //上次登录ip
  lastLoginIp: "",
  //上次登录ip地区
  lastLoginIpRegion: "",
  //上次登录 设备
  lastLoginUserAgent: "",
  //上次登录时间
  lastLoginTime: "",
  //左侧菜单树形结构
  menuTree: [],
  //存在页面路由的菜单集合
  menuRouterList: [],
  //是否完成menuRouter初始化
  menuRouterInitFlag: false,
  //父类菜单集合
  menuParentIdListMap: new Map(),
  // 功能点集合
  pointsList: [],
  // 标签页
  tagNav: null,
  // 缓存
  keepAliveIncludes: [],
  // 未读消息数量
  unreadMessageCount: 0,
  // 待办工作数
  toBeDoneCount: 0,
  // 流程审批待办数
  flowableTodoCount: 0,

  // 设置token
  setToken: (token: string) => {
    set({ token });
    tokenManager.setAccessToken(token);
  },

  // 设置刷新token
  setRefreshToken: (refreshToken: string) => {
    tokenManager.setRefreshToken(refreshToken);
  },

  // 移除token
  removeToken: () => {
    set({ token: "" });
    tokenManager.removeAccessToken();
    tokenManager.removeRefreshToken();
  },

  // 设置用户信息
  setUserInfo: (userInfo: Partial<UserInfo>) => {
    set(userInfo);
  },
}));

export default useUserStore;
