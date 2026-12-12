import React, { useState } from "react";
import { Layout, Menu, Avatar, Tag, Button, Drawer, Space, Typography, Tooltip } from "antd";
import {
  DashboardOutlined,
  AppleOutlined,
  CalendarOutlined,
  LogoutOutlined,
  SafetyCertificateOutlined,
  PlusCircleOutlined,
  MenuOutlined,
  UserOutlined,
  ApiOutlined,
} from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { API_BASE_URL } from "../../api/client";

const { Sider, Header, Content } = Layout;
const { Text } = Typography;

export default function AppLayout({ children }) {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const userNavItems = [
    {
      key: "/dashboard",
      icon: <DashboardOutlined />,
      label: "Diet Dashboard",
    },
    {
      key: "/foods",
      icon: <AppleOutlined />,
      label: "Food Explorer",
    },
    {
      key: "/history",
      icon: <CalendarOutlined />,
      label: "Daily Track History",
    },
  ];

  const adminNavItems = [
    {
      key: "/admin",
      icon: <SafetyCertificateOutlined />,
      label: "Admin Studio",
    },
    {
      key: "/admin/add-dish",
      icon: <PlusCircleOutlined />,
      label: "Add New Dish",
    },
    {
      key: "/foods",
      icon: <AppleOutlined />,
      label: "Food Catalog",
    },
    {
      key: "/dashboard",
      icon: <DashboardOutlined />,
      label: "Personal Tracker",
    },
  ];

  const menuItems = isAdmin ? adminNavItems : userNavItems;

  const handleMenuClick = ({ key }) => {
    navigate(key);
    setMobileOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const siderContent = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div className="ng-sider-brand">
        <div className="ng-brand-icon">N</div>
        <div>
          <div className="ng-sider-brand-name">Nutrigy</div>
          <div className="ng-sider-brand-tag">
            {isAdmin ? "Admin Console" : "Personal Diet"}
          </div>
        </div>
      </div>

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={handleMenuClick}
        style={{ flex: 1 }}
      />

      <div
        style={{
          margin: 14,
          padding: 14,
          borderRadius: 14,
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <ApiOutlined style={{ color: "#6ee7b7" }} />
          <Text style={{ color: "#e2e8f0", fontSize: 12, fontWeight: 600 }}>
            CORS API Connected
          </Text>
        </div>
        <Text className="ng-mono" style={{ color: "#94a3b8", fontSize: 11 }}>
          {API_BASE_URL || (typeof window !== "undefined" ? window.location.origin : "Same-Origin API")}
        </Text>
      </div>
    </div>
  );

  return (
    <Layout className="ng-app-layout">
      <Sider
        width={252}
        className="ng-sider"
        breakpoint="lg"
        collapsedWidth={0}
        trigger={null}
      >
        {siderContent}
      </Sider>

      <Drawer
        placement="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        width={260}
        styles={{ body: { padding: 0, background: "#071914" } }}
      >
        {siderContent}
      </Drawer>

      <Layout style={{ background: "transparent" }}>
        <Header className="ng-header">
          <Space size="middle">
            <Button
              type="text"
              icon={<MenuOutlined />}
              onClick={() => setMobileOpen(true)}
              className="ng-mobile-menu-btn"
              style={{ display: "inline-flex" }}
            />
            <div>
              <Text strong style={{ fontSize: 15, display: "block", lineHeight: 1.2 }}>
                {menuItems.find((m) => m.key === location.pathname)?.label || "Nutrigy"}
              </Text>
              <Text type="secondary" style={{ fontSize: 12 }}>
                Smart nutrition & daily calorie intelligence
              </Text>
            </div>
          </Space>

          <Space size="middle">
            <Tag
              color={isAdmin ? "gold" : "emerald"}
              style={{
                borderRadius: 999,
                padding: "3px 12px",
                fontWeight: 700,
                textTransform: "uppercase",
                fontSize: 11,
                border: "none",
                background: isAdmin ? "#fef3c7" : "#d1fae5",
                color: isAdmin ? "#92400e" : "#065f46",
              }}
            >
              {user?.role || "user"}
            </Tag>

            <Space size={10}>
              <Avatar
                style={{
                  background: "linear-gradient(135deg, #10b981, #047857)",
                  fontWeight: 700,
                }}
                icon={<UserOutlined />}
              >
                {user?.name?.[0]?.toUpperCase()}
              </Avatar>
              <div style={{ lineHeight: 1.25 }}>
                <Text strong style={{ display: "block", fontSize: 13 }}>
                  {user?.name}
                </Text>
                <Text type="secondary" style={{ fontSize: 11.5 }}>
                  {user?.email}
                </Text>
              </div>
            </Space>

            <Tooltip title="Sign out">
              <Button
                icon={<LogoutOutlined />}
                onClick={handleLogout}
                danger
                type="text"
              >
                Logout
              </Button>
            </Tooltip>
          </Space>
        </Header>

        <Content className="ng-main-content ng-animate-up">{children}</Content>
      </Layout>
    </Layout>
  );
}
