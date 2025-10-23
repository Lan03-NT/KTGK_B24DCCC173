import React from "react";
import { Menu } from "antd";
import { NavLink, useLocation } from "react-router-dom";

const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <Menu theme="dark" mode="horizontal" selectedKeys={[location.pathname]}>
      <Menu.Item key="/">
        <NavLink to="/">Trang chủ</NavLink>
      </Menu.Item>
      <Menu.Item key="/create">
        <NavLink to="/create">Viết bài mới</NavLink>
      </Menu.Item>
    </Menu>
  );
};

export default Navbar;
