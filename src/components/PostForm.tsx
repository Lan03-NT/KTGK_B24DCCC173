import React from "react";
import { Form, Input, Select, Button } from "antd";
import { Post } from "../types/Post";

interface Props {
  initialValues?: Post;
  onSubmit: (values: any) => void;
  onCancel: () => void;
}

const PostForm: React.FC<Props> = ({ initialValues, onSubmit, onCancel }) => {
  const [form] = Form.useForm();

  return (
    <Form form={form} layout="vertical" initialValues={initialValues} onFinish={onSubmit}>
      <Form.Item label="Tiêu đề" name="title" rules={[{ required: true, min: 10, message: "Ít nhất 10 ký tự" }]}>
        <Input />
      </Form.Item>

      <Form.Item label="Tác giả" name="author" rules={[{ required: true, min: 3, message: "Ít nhất 3 ký tự" }]}>
        <Input />
      </Form.Item>

      <Form.Item label="URL ảnh" name="thumbnail" rules={[{ required: true }]}>
        <Input />
      </Form.Item>

      <Form.Item label="Nội dung" name="content" rules={[{ required: true, min: 50, message: "Ít nhất 50 ký tự" }]}>
        <Input.TextArea rows={10} />
      </Form.Item>

      <Form.Item label="Thể loại" name="category" rules={[{ required: true }]}>
        <Select>
          <Select.Option value="Công nghệ">Công nghệ</Select.Option>
          <Select.Option value="Du lịch">Du lịch</Select.Option>
          <Select.Option value="Ẩm thực">Ẩm thực</Select.Option>
          <Select.Option value="Đời sống">Đời sống</Select.Option>
          <Select.Option value="Khác">Khác</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" style={{ marginRight: 10 }}>
          {initialValues ? "Cập nhật" : "Đăng bài"}
        </Button>
        <Button onClick={onCancel}>Hủy</Button>
      </Form.Item>
    </Form>
  );
};

export default PostForm;
