import React, { useState } from "react";
import {
  Form,
  Input,
  InputNumber,
  Button,
  Alert,
  Typography,
  Row,
  Col,
  Segmented,
  Divider,
  Tag,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  UserAddOutlined,
  SafetyCertificateOutlined,
  ApiOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { API_BASE_URL } from "../../api/client";

const { Title, Text } = Typography;

export default function RegisterForm() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = async (values) => {
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);
    try {
      const res = await register({ ...values, role });
      setSuccessMsg(res?.message || "User registered successfully! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 1100);
    } catch (err) {
      setErrorMsg(err.message || "Registration failed. Please verify your details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <Tag
          icon={<ApiOutlined />}
          style={{
            marginBottom: 10,
            borderRadius: 999,
            background: "#ecfdf5",
            color: "#047857",
            borderColor: "#a7f3d0",
            fontFamily: "var(--ng-font-mono)",
            fontSize: 11,
          }}
        >
          POST {API_BASE_URL}/api/users/register
        </Tag>
        <Title level={2} style={{ margin: "0 0 6px", fontWeight: 800 }}>
          Create your Nutrigy account
        </Title>
        <Text type="secondary">
          Register with your body metrics for personalized calorie tracking or as an Admin.
        </Text>
      </div>

      {errorMsg && (
        <Alert type="error" showIcon message={errorMsg} style={{ marginBottom: 16, borderRadius: 12 }} />
      )}
      {successMsg && (
        <Alert type="success" showIcon message={successMsg} style={{ marginBottom: 16, borderRadius: 12 }} />
      )}

      <Form
        form={form}
        layout="vertical"
        size="middle"
        onFinish={handleSubmit}
        requiredMark={false}
        initialValues={{ age: 24, height: 170, weight: 65 }}
      >
        <Form.Item label="Account Role">
          <Segmented
            block
            value={role}
            onChange={setRole}
            options={[
              {
                label: (
                  <span style={{ fontWeight: 600 }}>
                    <UserOutlined /> Personal Diet User
                  </span>
                ),
                value: "user",
              },
              {
                label: (
                  <span style={{ fontWeight: 600 }}>
                    <SafetyCertificateOutlined /> Nutrition Admin
                  </span>
                ),
                value: "admin",
              },
            ]}
          />
        </Form.Item>

        <Row gutter={12}>
          <Col xs={24} sm={12}>
            <Form.Item
              label="Full Name"
              name="name"
              rules={[
                { required: true, message: "Name is required" },
                { min: 3, message: "At least 3 characters" },
              ]}
            >
              <Input prefix={<UserOutlined style={{ color: "#94a3b8" }} />} placeholder="Lingesh" />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item
              label="Email Address"
              name="email"
              rules={[
                { required: true, message: "Email is required" },
                { type: "email", message: "Invalid email" },
              ]}
            >
              <Input prefix={<MailOutlined style={{ color: "#94a3b8" }} />} placeholder="lingesh@example.com" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          label="Password"
          name="password"
          rules={[
            { required: true, message: "Password is required" },
            { min: 8, message: "Minimum 8 characters required" },
          ]}
        >
          <Input.Password
            prefix={<LockOutlined style={{ color: "#94a3b8" }} />}
            placeholder="Minimum 8 characters"
          />
        </Form.Item>

        <Row gutter={12}>
          <Col xs={8}>
            <Form.Item
              label="Age"
              name="age"
              rules={[{ required: true, message: "Age required" }]}
            >
              <InputNumber min={10} max={120} style={{ width: "100%" }} addonAfter="yrs" />
            </Form.Item>
          </Col>
          <Col xs={8}>
            <Form.Item
              label="Height"
              name="height"
              rules={[{ required: true, message: "Height required" }]}
            >
              <InputNumber min={80} max={250} style={{ width: "100%" }} addonAfter="cm" />
            </Form.Item>
          </Col>
          <Col xs={8}>
            <Form.Item
              label="Weight"
              name="weight"
              rules={[{ required: true, message: "Weight required" }]}
            >
              <InputNumber min={20} max={300} style={{ width: "100%" }} addonAfter="kg" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ marginTop: 8, marginBottom: 10 }}>
          <Button
            type="primary"
            htmlType="submit"
            block
            loading={loading}
            icon={<UserAddOutlined />}
            className="ng-btn-primary"
            style={{ height: 44, fontSize: 15 }}
          >
            Register as {role === "admin" ? "Admin" : "User"}
          </Button>
        </Form.Item>
      </Form>

      <Divider style={{ margin: "14px 0" }} />

      <div style={{ textAlign: "center" }}>
        <Text type="secondary">Already registered? </Text>
        <Link to="/login" style={{ fontWeight: 700, color: "#059669" }}>
          Sign in here
        </Link>
      </div>
    </div>
  );
}
