import { BrowserRouter, Route, Routes } from "react-router";
import { ConfigProvider, App as AntdApp } from "antd";
import zhCN from "antd/locale/zh_CN";
import { ThemedLayout } from "@/components/layout/index";
import { LoginPage as Login } from "@/pages/login/index";
import { AuthGuard } from "@/components/guard/AuthGuard";
import { RegularChangePasswordModal } from "./components/business/change-password";

// A simple welcome page since we removed Refine's WelcomePage
const WelcomePage = () => {
  return (
    <div className="flex items-center justify-center h-full text-2xl text-gray-500">
      欢迎来到 IPASS 管理系统
      <RegularChangePasswordModal
        open={true}
        onCancel={() => {}}
        onOk={() => {}}
      />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <ConfigProvider locale={zhCN}>
        <AntdApp>
          <Routes>
            {/* 公开路由 */}
            <Route path="/login" element={<Login />} />

            {/* 受保护路由 */}
            <Route
              path="/"
              element={
                <AuthGuard>
                  <ThemedLayout />
                </AuthGuard>
              }
            >
              <Route index element={<WelcomePage />} />
              {/* 这里可以继续添加更多子路由 */}
            </Route>
          </Routes>
        </AntdApp>
      </ConfigProvider>
    </BrowserRouter>
  );
}

export default App;
