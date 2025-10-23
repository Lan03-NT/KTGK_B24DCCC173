import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { Post } from "../types/Post";
import { message } from "antd";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const PostEdit: React.FC<Props> = ({ posts, setPosts }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const editing = Boolean(id);
  const post = posts.find((p) => p.id === Number(id));

  const handleSubmit = (values: any) => {
    if (editing && post) {
      setPosts(posts.map((p) => (p.id === post.id ? { ...p, ...values } : p)));
      message.success("Cập nhật thành công!");
      navigate(`/posts/${post.id}`);
    } else {
      const newPost: Post = {
        ...values,
        id: Date.now(),
        date: new Date().toISOString().split("T")[0],
      };
      setPosts([...posts, newPost]);
      message.success("Đăng bài thành công!");
      navigate("/");
    }
  };

  return (
    <div>
      <h2>{editing ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}</h2>
      <PostForm initialValues={post} onSubmit={handleSubmit} onCancel={() => navigate("/")} />
    </div>
  );
};

export default PostEdit;
