import React, { useState } from "react";
import {
  Card,
  Form,
  Input,
  InputNumber,
  Select,
  Button,
  Row,
  Col,
  Alert,
  Typography,
  Divider,
  Tag,
} from "antd";
import { PlusCircleOutlined, CheckCircleOutlined } from "@ant-design/icons";
import { addNewDish } from "../../api/foodApi";
import FoodCard from "../foods/FoodCard";

const { Title, Text } = Typography;

const DEFAULT_VALUES = {
  name: "",
  category: "Indian Dishes",
  foodType: "vegetarian",
  image:
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
  servingSize: 100,
  servingUnit: "g",
  calories: 210,
  protein: 12,
  carbs: 22,
  fats: 8,
  fiber: 4,
  sugar: 3,
  saturatedFat: 2,
  cholesterol: 15,
  sodium: 320,
  potassium: 280,
  vitaminC: 8,
  calcium: 90,
  iron: 2.1,
};

export default function AddDishForm({ onDishCreated, onRouteError }) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const watchedValues = Form.useWatch([], form) || DEFAULT_VALUES;

  const handleSubmit = async (values) => {
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);
    try {
      const res = await addNewDish(values);
      setSuccessMsg(res?.message || "New dish added successfully!");
      onDishCreated?.(values);
      form.resetFields();
    } catch (err) {
      if (err.isFoodRouteMount404) {
        onRouteError?.();
      }
      setErrorMsg(err.message || "Failed to publish dish.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Row gutter={[20, 20]}>
      <Col xs={24} lg={16}>
        <Card styles={{ body: { padding: 26 } }}>
          <div style={{ marginBottom: 18 }}>
            <Tag
              color="gold"
              style={{ borderRadius: 999, fontWeight: 700, marginBottom: 8 }}
            >
              ADMIN ONLY • POST /api/foods/addnewdish
            </Tag>
            <Title level={3} style={{ margin: "0 0 4px" }}>
              Publish Verified Dish to Nutrigy
            </Title>
            <Text type="secondary">
              All fields match the backend <code>foodSchema.js</code> nutritional model.
            </Text>
          </div>

          {errorMsg && (
            <Alert type="error" showIcon message={errorMsg} style={{ marginBottom: 16 }} />
          )}
          {successMsg && (
            <Alert
              type="success"
              showIcon
              icon={<CheckCircleOutlined />}
              message={successMsg}
              style={{ marginBottom: 16 }}
            />
          )}

          <Form
            form={form}
            layout="vertical"
            initialValues={DEFAULT_VALUES}
            onFinish={handleSubmit}
          >
            <div className="ng-section-kicker">1. Basic Identity</div>
            <Row gutter={12}>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Dish Name"
                  name="name"
                  rules={[
                    { required: true, message: "Name is mandatory" },
                    { min: 3, message: "At least 3 characters required" },
                  ]}
                >
                  <Input placeholder="e.g., Palak Paneer Bowl" />
                </Form.Item>
              </Col>
              <Col xs={12} md={6}>
                <Form.Item
                  label="Category"
                  name="category"
                  rules={[{ required: true, message: "Category is mandatory" }]}
                >
                  <Select
                    options={[
                      { label: "Indian Dishes", value: "Indian Dishes" },
                      { label: "Fruits", value: "Fruits" },
                      { label: "Grains", value: "Grains" },
                    ]}
                  />
                </Form.Item>
              </Col>
              <Col xs={12} md={6}>
                <Form.Item
                  label="Food Type"
                  name="foodType"
                  rules={[{ required: true, message: "Food type is mandatory" }]}
                >
                  <Select
                    options={[
                      { label: "Vegetarian", value: "vegetarian" },
                      { label: "Non-Vegetarian", value: "non-vegetarian" },
                    ]}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={12}>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Image URL"
                  name="image"
                  rules={[{ required: true, message: "Image URL is mandatory" }]}
                >
                  <Input placeholder="https://..." />
                </Form.Item>
              </Col>
              <Col xs={12} md={6}>
                <Form.Item
                  label="Serving Size"
                  name="servingSize"
                  rules={[{ required: true, message: "Serving size required" }]}
                >
                  <InputNumber min={1} style={{ width: "100%" }} />
                </Form.Item>
              </Col>
              <Col xs={12} md={6}>
                <Form.Item
                  label="Serving Unit"
                  name="servingUnit"
                  rules={[{ required: true, message: "Unit required" }]}
                >
                  <Input placeholder="g / ml / bowl" />
                </Form.Item>
              </Col>
            </Row>

            <Divider style={{ margin: "12px 0 18px" }} />
            <div className="ng-section-kicker">2. Macronutrients</div>
            <Row gutter={12}>
              {[
                { name: "calories", label: "Calories (kcal)" },
                { name: "protein", label: "Protein (g)" },
                { name: "carbs", label: "Carbs (g)" },
                { name: "fats", label: "Total Fats (g)" },
                { name: "fiber", label: "Fiber (g)" },
                { name: "sugar", label: "Sugar (g)" },
                { name: "saturatedFat", label: "Saturated Fat (g)" },
              ].map((field) => (
                <Col key={field.name} xs={12} sm={8} md={6}>
                  <Form.Item
                    label={field.label}
                    name={field.name}
                    rules={[{ required: true, message: "Required" }]}
                  >
                    <InputNumber min={0} step={0.1} style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
              ))}
            </Row>

            <Divider style={{ margin: "12px 0 18px" }} />
            <div className="ng-section-kicker">3. Micronutrients & Minerals (mg)</div>
            <Row gutter={12}>
              {[
                { name: "cholesterol", label: "Cholesterol (mg)" },
                { name: "sodium", label: "Sodium (mg)" },
                { name: "potassium", label: "Potassium (mg)" },
                { name: "vitaminC", label: "Vitamin C (mg)" },
                { name: "calcium", label: "Calcium (mg)" },
                { name: "iron", label: "Iron (mg)" },
              ].map((field) => (
                <Col key={field.name} xs={12} sm={8} md={8}>
                  <Form.Item
                    label={field.label}
                    name={field.name}
                    rules={[{ required: true, message: "Required" }]}
                  >
                    <InputNumber min={0} step={0.1} style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
              ))}
            </Row>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={loading}
              icon={<PlusCircleOutlined />}
              className="ng-btn-primary"
              style={{ marginTop: 8, height: 46, paddingInline: 28 }}
            >
              Publish Dish to Catalog
            </Button>
          </Form>
        </Card>
      </Col>

      <Col xs={24} lg={8}>
        <Card styles={{ body: { padding: 22 } }}>
          <div className="ng-section-kicker">Live User Card Preview</div>
          <Title level={5} style={{ margin: "0 0 14px" }}>
            How users see this dish
          </Title>
          <FoodCard
            food={{
              ...DEFAULT_VALUES,
              ...watchedValues,
              name: watchedValues.name || "Untitled Nutrigy Dish",
            }}
          />
        </Card>
      </Col>
    </Row>
  );
}
