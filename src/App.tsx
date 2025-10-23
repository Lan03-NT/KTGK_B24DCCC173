import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "antd";
import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import PostDetail from "./pages/PostDetail";
import PostEdit from "./pages/PostEdit";
import { Post } from "./types/Post";

const { Header, Content } = Layout;

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: "Công nghệ AI hiện đại",
      author: "Nguyễn Văn A",
      thumbnail: "https://picsum.photos/300?random=1",
      content: "Nội dung chi tiết bài viết về AI...",
      category: "Công nghệ",
      date: "2025-10-20",
    },
    {
      id: 2,
      title: "Khám phá Đà Lạt mộng mơ",
      author: "Trần Thị B",
      thumbnail: "https://picsum.photos/300?random=2",
      content: "Nội dung chi tiết bài viết về Đà Lạt...",
      category: "Du lịch",
      date: "2025-10-21",
    },
    {
      id: 3,
      title: "Ẩm thực đường phố Hà Nội",
      author: "Lê Văn C",
      thumbnail: "https://picsum.photos/300?random=3",
      content: "Ẩm thực Hà Nội rất phong phú và hấp dẫn...",
      category: "Ẩm thực",
      date: "2025-10-22",
    },
  ]);

  return (
    <Router>
      <Layout>
        <Header>
          <Navbar />
        </Header>
        <Content style={{ padding: "20px 50px" }}>
          <Routes>
            <Route path="/" element={<PostList posts={posts} setPosts={setPosts} />} />
            <Route path="/posts" element={<PostList posts={posts} setPosts={setPosts} />} />
            <Route path="/posts/:id" element={<PostDetail posts={posts} setPosts={setPosts} />} />
            <Route path="/create" element={<PostEdit posts={posts} setPosts={setPosts} />} />
            <Route path="/posts/edit/:id" element={<PostEdit posts={posts} setPosts={setPosts} />} />
          </Routes>
        </Content>
      </Layout>
    </Router>
  );
};

export default App;
