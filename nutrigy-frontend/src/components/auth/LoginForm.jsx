import React, { useState } from "react";
import { Form, Input, Button, Alert, Typography, Divider, Tag } from "antd";
import { MailOutlined, LockOutlined, LoginOutlined, ApiOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { API_BASE_URL } from "../../api/client";

const { Title, Text } = Typography;

export default function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (values) => {
    setErrorMsg("");
    setLoading(true);
    try {
      const loggedInUser = await login({
        email: values.email.trim(),
        password: values.password,
      });
      if (loggedInUser?.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
    } catch (err) {
      setErrorMsg(err.message || "Sign in failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Tag
          icon={<ApiOutlined />}
          style={{
            marginBottom: 12,
            borderRadius: 999,
            background: "#ecfdf5",
            color: "#047857",
            borderColor: "#a7f3d0",
            fontFamily: "var(--ng-font-mono)",
            fontSize: 11,
          }}
        >
          POST {API_BASE_URL}/api/users/login
        </Tag>
        <Title level={2} style={{ margin: "0 0 6px", fontWeight: 800 }}>
          Welcome back to Nutrigy
        </Title>
        <Text type="secondary">
          Sign in as a <strong>User</strong> to track your personal diet or as an{" "}
          <strong>Admin</strong> to manage food dishes.
        </Text>
      </div>

      {errorMsg && (
        <Alert
          type="error"
          showIcon
          message={errorMsg}
          style={{ marginBottom: 18, borderRadius: 12 }}
        />
      )}

      <Form layout="vertical" size="large" onFinish={handleSubmit} requiredMark={false}>
        <Form.Item
          label="Email Address"
          name="email"
          rules={[
            { required: true, message: "Please enter your email" },
            { type: "email", message: "Please enter a valid email" },
          ]}
        >
          <Input prefix={<MailOutlined style={{ color: "#94a3b8" }} />} placeholder="you@example.com" />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[
            { required: true, message: "Please enter your password" },
            { min: 6, message: "Enter your account password" },
          ]}
        >
          <Input.Password
            prefix={<LockOutlined style={{ color: "#94a3b8" }} />}
            placeholder="Enter your password"
          />
        </Form.Item>

        <Form.Item style={{ marginBottom: 12, marginTop: 8 }}>
          <Button
            type="primary"
            htmlType="submit"
            block
            loading={loading}
            icon={<LoginOutlined />}
            className="ng-btn-primary"
            style={{ height: 46, fontSize: 15 }}
          >
            Sign In to Nutrigy
          </Button>
        </Form.Item>
      </Form>

      <Divider style={{ margin: "18px 0" }}>
        <Text type="secondary" style={{ fontSize: 12 }}>
          New to Nutrigy?
        </Text>
      </Divider>

      <div style={{ textAlign: "center" }}>
        <Text type="secondary">Don&apos;t have an account yet? </Text>
        <Link to="/register" style={{ fontWeight: 700, color: "#059669" }}>
          Create your diet profile
        </Link>
      </div>
    </div>
  );
}
