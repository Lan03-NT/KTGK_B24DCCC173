import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button, Typography, Popconfirm, message } from "antd";
import { Post } from "../types/Post";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const PostDetail: React.FC<Props> = ({ posts, setPosts }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find((p) => p.id === Number(id));
  if (!post) return <p>Bài viết không tồn tại</p>;

  const handleDelete = () => {
    setPosts(posts.filter((p) => p.id !== post.id));
    message.success("Đã xóa bài viết!");
    navigate("/");
  };

  return (
    <div>
      <Typography.Title>{post.title}</Typography.Title>
      <img src={post.thumbnail} alt={post.title} style={{ width: "100%", maxHeight: 400, objectFit: "cover" }} />
      <p>
        <strong>Tác giả:</strong> {post.author}
      </p>
      <p>
        <strong>Ngày đăng:</strong> {post.date}
      </p>
      <p>
        <strong>Thể loại:</strong> {post.category}
      </p>
      <Typography.Paragraph>{post.content}</Typography.Paragraph>
      <Button onClick={() => navigate(-1)} style={{ marginRight: 10 }}>
        Quay lại
      </Button>
      <Button type="primary" onClick={() => navigate(`/posts/edit/${post.id}`)} style={{ marginRight: 10 }}>
        Chỉnh sửa
      </Button>
      <Popconfirm title="Xóa bài viết?" onConfirm={handleDelete}>
        <Button danger>Xóa</Button>
      </Popconfirm>
    </div>
  );
};

export default PostDetail;
