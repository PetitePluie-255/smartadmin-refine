import React from "react";
import { Navigate, useLocation } from "react-router";
import { tokenManager } from "@/lib/tokenManager";

interface AuthGuardProps {
  children: React.ReactNode;
}

export const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const location = useLocation();
  const token = tokenManager.getAccessToken();

  // 如果没有 token，重定向到登录页，并带上当前准备访问的路径，以便登录后重定向回来
  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // TODO: 后续可以在这里加入更细粒度的鉴权，比如检查 useUserStore 里的 userInfo 是否存在，
  // 如果不存在则发起获取用户信息的请求。

  return <>{children}</>;
};
