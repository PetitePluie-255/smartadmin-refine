import { login, LoginParams } from "@/apis/auth";
import useUserStore from "@/store/modules/userStore";

export const useAuth = () => {
  const userStore = useUserStore();

  const loginIn = async (params: LoginParams) => {
    const result = await login(params);
    userStore.setToken(result.token);
    userStore.setUserInfo({
      token: result.token,
      employeeId: result.userId,
      avatar: result.avatar,
      loginName: result.loginName,
      actualName: result.userName,
      phone: result.phone,
      departmentId: result.departmentId,
      departmentName: result.departmentName,
      needUpdatePwdFlag: result.needUpdatePwdFlag,
      administratorFlag: result.administratorFlag,
      lastLoginIp: result.lastLoginIp,
      lastLoginIpRegion: result.lastLoginIpRegion,
      lastLoginUserAgent: result.lastLoginUserAgent,
      lastLoginTime: result.lastLoginTime,
      menuTree: result.menuList,
      menuRouterList: [],
      menuRouterInitFlag: false,
      menuParentIdListMap: new Map(),
      pointsList: [],
      tagNav: null,
      keepAliveIncludes: [],
      unreadMessageCount: 0,
      toBeDoneCount: 0,
      flowableTodoCount: 0,
    });
  };

  const logout = async () => {
    userStore.removeToken();
    userStore.setUserInfo({
      token: "",
      employeeId: null,
      avatar: "",
      loginName: "",
      actualName: "",
      phone: "",
      departmentId: null,
      departmentName: "",
      needUpdatePwdFlag: false,
      administratorFlag: false,
      lastLoginIp: "",
      lastLoginIpRegion: "",
      lastLoginUserAgent: "",
      lastLoginTime: "",
      menuTree: [],
      menuRouterList: [],
      menuRouterInitFlag: false,
      menuParentIdListMap: new Map(),
      pointsList: [],
      tagNav: null,
      keepAliveIncludes: [],
      unreadMessageCount: 0,
      toBeDoneCount: 0,
      flowableTodoCount: 0,
    });
  };
  return {
    loginIn,
    logout,
  };
};
