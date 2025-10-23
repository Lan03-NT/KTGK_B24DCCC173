import React, { useState } from "react";
import { Input, Row, Col, Typography } from "antd";
import { Post } from "../types/Post";
import PostCard from "../components/PostCard";
import { useNavigate } from "react-router-dom";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const PostList: React.FC<Props> = ({ posts, setPosts }) => {
  const [filter, setFilter] = useState("");
  const navigate = useNavigate();

  const filteredPosts = posts.filter((p) => p.title.toLowerCase().includes(filter.toLowerCase()));

  const handleDelete = (id: number) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  return (
    <div>
      <Typography.Title level={2}>Danh sách bài viết ({filteredPosts.length})</Typography.Title>
      <Input.Search
        placeholder="Tìm theo tiêu đề..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ width: 300, marginBottom: 20 }}
      />
      <br />
      <Row gutter={[16, 16]}>
        {filteredPosts.map((post) => (
          <Col key={post.id} xs={24} sm={12} md={8}>
            <PostCard post={post} onDelete={handleDelete} />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default PostList;
