import { useEffect, useState } from "react";
import { Button, Checkbox, Form, Input, message } from "antd";
import type { CheckboxProps } from "antd";
import { getCaptcha } from "@/apis/auth";
import { useNavigate } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { decryptData, encryptData } from "@/lib/encrypt";
import "./index.css";
import { storage } from "@/lib/storage";

// 1. 定义专属当前页面的表单类型（和 UI 强绑定）
interface LoginFormValues {
  loginName: string;
  password: string | null;
  captchaCode: string;
  captchaUuid: string;
  loginDevice: number;
}

export const LoginPage = () => {
  // 验证码图片
  const [captchaBase64Image, setCaptchaBase64Image] = useState("");
  // 验证码唯一标识
  const [captchaUuid, setCaptchaUuid] = useState("");
  // 登录loading状态
  const [loading, setLoading] = useState(false);
  // 路由
  const navigate = useNavigate();
  // 登录
  const { loginIn } = useAuth();
  // 表单
  const [form] = Form.useForm<LoginFormValues>();

  // 获取存储的登录信息
  const getLoginInfo = () => {
    const loginInfo = storage.get("loginInfo");
    if (loginInfo) {
      const loginInfoParse = JSON.parse(loginInfo);
      form.setFieldsValue(loginInfoParse);
      // 解密密码
      const password = decryptData(loginInfoParse.password || "");
      form.setFieldValue("password", password);
    }
  };

  // 获取验证码
  const handleGetCaptcha = async () => {
    try {
      const result = await getCaptcha();
      setCaptchaBase64Image(result.captchaBase64Image);
      setCaptchaUuid(result.captchaUuid);
    } catch (e) {
      console.error(e);
    }
  };

  // 页面加载时获取验证码和登录信息
  useEffect(() => {
    handleGetCaptcha();
    getLoginInfo();
  }, []);

  // 登录
  const onFinish = async (values: LoginFormValues) => {
    try {
      setLoading(true);
      await loginIn({
        loginName: values.loginName,
        password: encryptData(values.password) || '',
        captchaCode: values.captchaCode,
        captchaUuid,
        loginDevice: 1,
      });
      message.success("登录成功");
      navigate("/", { replace: true });
    } catch (error) {
      console.error(error);
      message.error("登录失败");
      // 登录失败通常需要刷新验证码
      handleGetCaptcha();
    } finally {
      setLoading(false);
    }
  };

  // 记住密码
  const handleRememberPwd: CheckboxProps["onChange"] = (e) => {
    const flag = e.target.checked;
    if (flag) {
      const values = form.getFieldsValue();
      values.password = encryptData(values.password || "");
      storage.set("loginInfo", JSON.stringify(values));
    } else {
      storage.remove("loginInfo");
    }
  };

  return (
    <div className="w-full h-screen relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-complex"></div>
        <div className="absolute inset-0 bg-grid-complex"></div>
        <div className="absolute rounded-full blur-[80px] opacity-40 animate-float w-[400px] h-[400px] bg-primary top-[-100px] left-1/2 -translate-x-1/2 delay-0"></div>
        <div className="absolute rounded-full blur-[80px] opacity-40 animate-float w-[300px] h-[300px] bg-primary-light bottom-[-50px] left-[30%] -delay-[4s]"></div>
      </div>

      <div className="relative z-10 w-full h-screen flex items-center justify-center p-5">
        <div className="w-full max-w-[420px] p-9 sm:px-10 sm:py-12 bg-bg-card backdrop-blur-[20px] border border-border-subtle rounded-2xl sm:rounded-[20px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)_inset] animate-fade-in-up">
          <div className="text-center mb-8">
            <div className="w-12 h-12 sm:w-14 sm:h-14 text-primary-light mx-auto mb-5 animate-float-fast">
              <svg
                viewBox="0 0 60 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <path
                  d="M30 5L55 20V40L30 55L5 40V20L30 5Z"
                  stroke="currentColor"
                  strokeWidth={2}
                  fill="none"
                />
                <path
                  d="M30 15L45 25V35L30 45L15 35V25L30 15Z"
                  fill="currentColor"
                  opacity="0.3"
                />
                <circle cx="30" cy="30" r="8" fill="currentColor" />
              </svg>
            </div>
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[6px] sm:tracking-[8px] m-0 mb-2.5 bg-gradient-to-br from-text-primary to-primary-light bg-clip-text text-transparent">
              IPASS
            </h1>
            <p className="text-sm text-text-muted m-0 tracking-[2px]">
              新一代智能集成平台
            </p>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-border-subtle to-transparent mb-8"></div>

          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            autoComplete="off"
            className="login-form"
          >
            {/* 用户名 */}
            <Form.Item
              label=""
              name="loginName"
              validateTrigger="onBlur"
              rules={[{ required: true, message: "用户名不能为空" }]}
            >
              <Input placeholder="请输入用户名" size="large" />
            </Form.Item>

            {/* 密码 */}
            <Form.Item
              label=""
              name="password"
              validateTrigger="onBlur"
              rules={[{ required: true, message: "密码不能为空" }]}
            >
              <Input.Password placeholder="请输入密码" size="large" />
            </Form.Item>

            {/* 验证码 */}
            <Form.Item
              name="captchaCode"
              validateTrigger="onBlur"
              rules={[{ required: true, message: "验证码不能为空" }]}
            >
              <div className="flex items-center gap-2">
                <Input placeholder="请输入验证码" size="large" />
                <div className="h-full">
                  <img
                    className="h-full cursor-pointer max-w-none rounded-[10px]"
                    src={captchaBase64Image || undefined}
                    alt="captcha"
                    onClick={handleGetCaptcha}
                  />
                </div>
              </div>
            </Form.Item>

            {/* 记住密码 */}
            <Form.Item name="rememberPwd" valuePropName="checked">
              <Checkbox
                className="!text-text-muted"
                onChange={handleRememberPwd}
              >
                记住密码
              </Checkbox>
            </Form.Item>

            {/* 登录按钮 */}
            <Form.Item>
              <Button
                type="primary"
                size="large"
                className="w-full"
                htmlType="submit"
                loading={loading}
              >
                登录
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};
