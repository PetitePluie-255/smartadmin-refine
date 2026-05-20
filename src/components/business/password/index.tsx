import { Button, Form, Input } from "antd";
import "./index.css";

export const Password = () => {
  const tips =
    "密码长度8-20位，必须包含字母、数字、特殊符号（如：@#$%^&*()_+-=）等三种字符";

  const reg = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@#$%^&*()_+-=]).{8,20}$/;

  return (
    <div className="password-container">
      {/* 内容区域 */}
      <div className="password-form-area mt-[30px]!">
        <Form layout="vertical">
          <Form.Item
            label="原密码"
            name="oldPassword"
            validateTrigger="onBlur"
            rules={[{ required: true }]}
          >
            <Input.Password
              className="form-item"
              placeholder="请输入原密码"
              autoComplete="off"
            />
          </Form.Item>
          <Form.Item
            label="新密码"
            name="newPassword"
            help={tips}
            validateTrigger="onBlur"
            rules={[
              {
                required: true,
                pattern: reg,
              },
            ]}
          >
            <Input.Password
              className="form-item"
              placeholder="请输入新密码"
              autoComplete="off"
            />
          </Form.Item>
          <Form.Item
            label="确认密码"
            name="confirmPwd"
            help={tips}
            validateTrigger="onBlur"
            rules={[
              {
                required: true,
                pattern: reg,
              },
            ]}
          >
            <Input.Password
              className="form-item"
              placeholder="请输入确认密码"
              autoComplete="off"
            />
          </Form.Item>
        </Form>
        <Button type="primary" className="mt-12! ml-[250px]!">
          修改密码
        </Button>
      </div>
    </div>
  );
};
