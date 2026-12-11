import React from "react";
import { Modal, Tag, Space, Typography, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

const NUTRIENT_FIELDS = [
  { key: "calories", label: "Calories", unit: "kcal" },
  { key: "protein", label: "Protein", unit: "g" },
  { key: "carbs", label: "Carbohydrates", unit: "g" },
  { key: "fats", label: "Total Fats", unit: "g" },
  { key: "fiber", label: "Dietary Fiber", unit: "g" },
  { key: "sugar", label: "Total Sugar", unit: "g" },
  { key: "saturatedFat", label: "Saturated Fat", unit: "g" },
  { key: "cholesterol", label: "Cholesterol", unit: "mg" },
  { key: "sodium", label: "Sodium", unit: "mg" },
  { key: "potassium", label: "Potassium", unit: "mg" },
  { key: "vitaminC", label: "Vitamin C", unit: "mg" },
  { key: "calcium", label: "Calcium", unit: "mg" },
  { key: "iron", label: "Iron", unit: "mg" },
];

export default function FoodDetailModal({ food, open, onClose, onLogMeal }) {
  if (!food) return null;

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={[
        <Button key="close" onClick={onClose}>
          Close
        </Button>,
        onLogMeal && (
          <Button
            key="log"
            type="primary"
            icon={<PlusOutlined />}
            className="ng-btn-primary"
            onClick={() => {
              onClose();
              onLogMeal(food);
            }}
          >
            Add to Today&apos;s Track
          </Button>
        ),
      ].filter(Boolean)}
      width={680}
      title={null}
    >
      <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap", marginBottom: 14 }}>
        <img
          src={food.image}
          alt={food.name}
          style={{
            width: 96,
            height: 96,
            borderRadius: 18,
            objectFit: "cover",
            border: "1px solid var(--ng-border)",
          }}
        />
        <div>
          <Space style={{ marginBottom: 6 }}>
            <Tag color="green">{food.category}</Tag>
            <Tag color={food.foodType === "vegetarian" ? "success" : "error"}>
              {food.foodType}
            </Tag>
          </Space>
          <Title level={3} style={{ margin: 0 }}>
            {food.name}
          </Title>
          <Text type="secondary">
            Complete nutritional breakdown per {food.servingSize || 100} {food.servingUnit || "g"}
          </Text>
        </div>
      </div>

      <div className="ng-nutrient-grid">
        {NUTRIENT_FIELDS.map((item) => (
          <div key={item.key} className="ng-nutrient-tile">
            <span>{item.label}</span>
            <strong>
              {food[item.key] ?? 0} {item.unit}
            </strong>
          </div>
        ))}
      </div>
    </Modal>
  );
}
