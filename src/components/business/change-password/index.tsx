import { Modal, Alert } from "antd";
import React from "react";
import "./index.css";
import { Password } from "../password";

interface RegularChangePasswordModalProps {
  open: boolean;
  onCancel: () => void;
  onOk: () => void;
}

/**
 * 定期强制修改密码
 * @param param0
 * @returns
 */
export const RegularChangePasswordModal: React.FC<
  RegularChangePasswordModalProps
> = ({ open, onCancel, onOk }) => {
  return (
    <Modal
      width="620px"
      styles={{ body: { height: "420px" } }}
      title=""
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      closeIcon={false}
      maskClosable={true}
      footer={null}
    >
      <Alert
        className="alert-warning w-[550px]! px-4! py-2! items-center! "
        description="根据《网络安全法》和《数据安全法》要求，需要定期修改密码保障数据安全！"
        type="warning"
        showIcon
      />

      <Password></Password>
    </Modal>
  );
};
