import React from "react";
import { Card, Button, Popconfirm, Space } from "antd";
import { Post } from "../types/Post";
import { useNavigate } from "react-router-dom";

interface Props {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard: React.FC<Props> = ({ post, onDelete }) => {
  const navigate = useNavigate();

  return (
    <Card
      hoverable
      cover={<img alt={post.title} src={post.thumbnail} style={{ height: 180, objectFit: "cover" }} />}
      style={{ width: 300, margin: "10px" }}
    >
      <Card.Meta title={post.title} description={`Tác giả: ${post.author} - ${post.date}`} />
      <p style={{ marginTop: 10 }}>{post.content.slice(0, 100)}...</p>
      <Space>
        <Button type="link" onClick={() => navigate(`/posts/${post.id}`)}>
          Đọc thêm
        </Button>
        <Button type="link" onClick={() => navigate(`/posts/edit/${post.id}`)}>
          Chỉnh sửa
        </Button>
        <Popconfirm title="Bạn có chắc muốn xóa bài viết này?" onConfirm={() => onDelete(post.id)}>
          <Button type="link" danger>
            Xóa
          </Button>
        </Popconfirm>
      </Space>
    </Card>
  );
};

export default PostCard;
