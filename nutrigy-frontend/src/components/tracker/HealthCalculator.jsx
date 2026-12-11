import React from "react";
import { Card, Typography, Row, Col, InputNumber, Select, Tag, Space } from "antd";
import { HeartOutlined } from "@ant-design/icons";
import { useAuth } from "../../context/AuthContext";
import { computeHealthMetrics } from "../../utils/nutrition";

const { Title, Text } = Typography;

export default function HealthCalculator() {
  const { user, updateLocalProfile } = useAuth();
  const metrics = computeHealthMetrics({
    age: user?.age,
    height: user?.height,
    weight: user?.weight,
    activity: user?.activity,
    goal: user?.goal,
  });

  const bmiTagColor =
    metrics.bmiCategory === "Healthy"
      ? "success"
      : metrics.bmiCategory === "Underweight"
      ? "processing"
      : "warning";

  return (
    <Card style={{ height: "100%" }} styles={{ body: { padding: 24 } }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <div className="ng-section-kicker">Body Intelligence</div>
          <Title level={4} style={{ margin: 0 }}>
            <HeartOutlined style={{ color: "#10b981", marginRight: 8 }} />
            BMI & Diet Target
          </Title>
        </div>
        <Tag color={bmiTagColor} style={{ borderRadius: 999, fontWeight: 700 }}>
          BMI {metrics.bmi} ({metrics.bmiCategory})
        </Tag>
      </div>

      <Row gutter={[12, 12]}>
        <Col span={8}>
          <Text type="secondary" style={{ fontSize: 12, display: "block", marginBottom: 4 }}>
            Age (yrs)
          </Text>
          <InputNumber
            min={10}
            max={120}
            value={user?.age}
            onChange={(val) => val && updateLocalProfile({ age: val })}
            style={{ width: "100%" }}
          />
        </Col>
        <Col span={8}>
          <Text type="secondary" style={{ fontSize: 12, display: "block", marginBottom: 4 }}>
            Height (cm)
          </Text>
          <InputNumber
            min={80}
            max={250}
            value={user?.height}
            onChange={(val) => val && updateLocalProfile({ height: val })}
            style={{ width: "100%" }}
          />
        </Col>
        <Col span={8}>
          <Text type="secondary" style={{ fontSize: 12, display: "block", marginBottom: 4 }}>
            Weight (kg)
          </Text>
          <InputNumber
            min={20}
            max={300}
            value={user?.weight}
            onChange={(val) => val && updateLocalProfile({ weight: val })}
            style={{ width: "100%" }}
          />
        </Col>

        <Col span={12}>
          <Text type="secondary" style={{ fontSize: 12, display: "block", marginBottom: 4 }}>
            Diet Goal
          </Text>
          <Select
            value={user?.goal || "maintain"}
            onChange={(val) => updateLocalProfile({ goal: val })}
            style={{ width: "100%" }}
            options={[
              { label: "Fat Loss (-400 kcal)", value: "lose" },
              { label: "Maintain Weight", value: "maintain" },
              { label: "Lean Gain (+350 kcal)", value: "gain" },
            ]}
          />
        </Col>

        <Col span={12}>
          <Text type="secondary" style={{ fontSize: 12, display: "block", marginBottom: 4 }}>
            Activity Level
          </Text>
          <Select
            value={user?.activity || 1.45}
            onChange={(val) => updateLocalProfile({ activity: val })}
            style={{ width: "100%" }}
            options={[
              { label: "Sedentary (1.2x)", value: 1.2 },
              { label: "Light Active (1.375x)", value: 1.375 },
              { label: "Moderate (1.45x)", value: 1.45 },
              { label: "Very Active (1.65x)", value: 1.65 },
            ]}
          />
        </Col>
      </Row>

      <div
        style={{
          marginTop: 18,
          padding: 14,
          borderRadius: 14,
          background: "linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%)",
          border: "1px solid #bbf7d0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <div>
          <Text type="secondary" style={{ fontSize: 12, display: "block" }}>
            Recommended Daily Energy
          </Text>
          <Text strong className="ng-display" style={{ fontSize: 22, color: "#065f46" }}>
            {metrics.targetCalories} kcal / day
          </Text>
        </div>
        <Space size="middle">
          <Text className="ng-mono" style={{ fontSize: 12 }}>
            BMR: <strong>{metrics.bmr}</strong>
          </Text>
        </Space>
      </div>
    </Card>
  );
}
