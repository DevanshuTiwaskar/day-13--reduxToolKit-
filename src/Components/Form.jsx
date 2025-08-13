import React from "react";
import { Button, Checkbox, Form as AntForm, Input } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { adduser } from "../Features/UserSlice";

const UserForm = () => {
  const { name , email, mobile } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [form] = AntForm.useForm();

  const onFinish = (values) => {
    console.log("Success:", values);
    dispatch(adduser(values));
    form.resetFields();
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <>
      <div>
        <AntForm
          form={form}
          name="basic"
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 16 }}
          style={{ maxWidth: 600 }}
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <AntForm.Item
            label="name"
            name="name"
            rules={[{ required: true, message: "Please input your username!" }]}
          >
            <Input />
          </AntForm.Item>

          <AntForm.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please input your email!" }]}
          >
            <Input />
          </AntForm.Item>

          <AntForm.Item
            label="Mobile"
            name="mobile"
            rules={[{ required: true, message: "Please input your mobile number" }]}
          >
            <Input />
          </AntForm.Item>

          <AntForm.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password />
          </AntForm.Item>

          <AntForm.Item name="remember" valuePropName="checked" label={null}>
            <Checkbox>Remember me</Checkbox>
          </AntForm.Item>

          <AntForm.Item label={null}>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </AntForm.Item>
        </AntForm>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h2>Stored User Data:</h2>
        <p>Name: {name}</p>
        <p>Email: {email}</p>
        <p>Mobile: {mobile}</p>
      </div>
    </>
  );
};

export default UserForm;
