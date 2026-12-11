import React from "react";
import { Card, Table, Tag, Empty, Typography, Button, Space } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { scaleFoodNutrients } from "../../utils/nutrition";

const { Title, Text } = Typography;

export default function MealLogList({ tracks, loading, dateLabel, onOpenLogModal }) {
  const columns = [
    {
      title: "Food / Dish",
      key: "food",
      render: (_, record) => {
        const food = typeof record.foodId === "object" ? record.foodId : null;
        return (
          <Space>
            {food?.image && (
              <img
                src={food.image}
                alt={food.name}
                style={{ width: 42, height: 42, borderRadius: 10, objectFit: "cover" }}
              />
            )}
            <div>
              <Text strong style={{ display: "block" }}>
                {food?.name || `Food ID: ${record.foodId}`}
              </Text>
              <Text type="secondary" style={{ fontSize: 12 }}>
                {food?.category || "Tracked item"}
              </Text>
            </div>
          </Space>
        );
      },
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
      render: (qty, record) => {
        const unit = typeof record.foodId === "object" ? record.foodId?.servingUnit || "g" : "g";
        return (
          <Tag className="ng-mono" style={{ borderRadius: 999 }}>
            {qty} {unit}
          </Tag>
        );
      },
    },
    {
      title: "Calories",
      key: "calories",
      render: (_, record) => {
        const food = typeof record.foodId === "object" ? record.foodId : null;
        const scaled = scaleFoodNutrients(food, record.quantity);
        return (
          <Text strong className="ng-mono" style={{ color: "#d97706" }}>
            {scaled.calories} kcal
          </Text>
        );
      },
    },
    {
      title: "Macros (P / C / F)",
      key: "macros",
      render: (_, record) => {
        const food = typeof record.foodId === "object" ? record.foodId : null;
        const scaled = scaleFoodNutrients(food, record.quantity);
        return (
          <Text className="ng-mono" style={{ fontSize: 12.5 }}>
            {scaled.protein}g / {scaled.carbs}g / {scaled.fats}g
          </Text>
        );
      },
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (d) => <Text type="secondary">{d}</Text>,
    },
  ];

  return (
    <Card styles={{ body: { padding: 24 } }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div>
          <div className="ng-section-kicker">Meal Timeline</div>
          <Title level={4} style={{ margin: 0 }}>
            Tracked Foods {dateLabel ? `— ${dateLabel}` : ""}
          </Title>
        </div>
        {onOpenLogModal && (
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className="ng-btn-primary"
            onClick={onOpenLogModal}
          >
            Log Meal
          </Button>
        )}
      </div>

      {tracks.length === 0 && !loading ? (
        <Empty
          description="No meals tracked for this date yet. Log your first meal to see live macro totals."
          style={{ padding: "28px 0" }}
        />
      ) : (
        <Table
          rowKey={(r) => r._id || `${r.foodId}-${r.createdAt}`}
          columns={columns}
          dataSource={tracks}
          loading={loading}
          pagination={{ pageSize: 6, hideOnSinglePage: true }}
          scroll={{ x: 560 }}
        />
      )}
    </Card>
  );
}
