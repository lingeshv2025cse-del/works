import React, { useState } from "react";
import { Card, Table, Tag, Space, Input, Typography, Button } from "antd";
import { SearchOutlined, EyeOutlined, ReloadOutlined } from "@ant-design/icons";
import FoodDetailModal from "../foods/FoodDetailModal";

const { Title, Text } = Typography;

export default function AdminFoodCatalog({ foods = [], loading, onRefresh }) {
  const [search, setSearch] = useState("");
  const [inspectFood, setInspectFood] = useState(null);

  const filtered = foods.filter((f) =>
    !search.trim() ? true : f.name?.toLowerCase().includes(search.trim().toLowerCase())
  );

  const columns = [
    {
      title: "Dish",
      key: "name",
      render: (_, record) => (
        <Space>
          <img
            src={record.image}
            alt={record.name}
            style={{ width: 40, height: 40, borderRadius: 10, objectFit: "cover" }}
          />
          <div>
            <Text strong style={{ display: "block" }}>
              {record.name}
            </Text>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {record.servingSize || 100} {record.servingUnit || "g"}
            </Text>
          </div>
        </Space>
      ),
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      render: (cat) => <Tag color="green">{cat}</Tag>,
    },
    {
      title: "Type",
      dataIndex: "foodType",
      key: "foodType",
      render: (t) => (
        <Tag color={t === "vegetarian" ? "success" : "error"}>{t}</Tag>
      ),
    },
    {
      title: "Calories",
      dataIndex: "calories",
      key: "calories",
      render: (val) => (
        <Text strong className="ng-mono">
          {val} kcal
        </Text>
      ),
    },
    {
      title: "Macros (P / C / F)",
      key: "macros",
      render: (_, r) => (
        <Text className="ng-mono" style={{ fontSize: 12.5 }}>
          {r.protein}g / {r.carbs}g / {r.fats}g
        </Text>
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (_, r) => (
        <Button size="small" icon={<EyeOutlined />} onClick={() => setInspectFood(r)}>
          Inspect
        </Button>
      ),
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
          <div className="ng-section-kicker">Database Inventory</div>
          <Title level={4} style={{ margin: 0 }}>
            Food & Dish Catalog ({filtered.length})
          </Title>
        </div>

        <Space>
          <Input
            allowClear
            placeholder="Filter catalog..."
            prefix={<SearchOutlined />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: 220 }}
          />
          <Button icon={<ReloadOutlined />} onClick={onRefresh}>
            Refresh
          </Button>
        </Space>
      </div>

      <Table
        rowKey={(r) => r._id || r.name}
        columns={columns}
        dataSource={filtered}
        loading={loading}
        pagination={{ pageSize: 7, hideOnSinglePage: true }}
        scroll={{ x: 640 }}
      />

      <FoodDetailModal
        food={inspectFood}
        open={Boolean(inspectFood)}
        onClose={() => setInspectFood(null)}
      />
    </Card>
  );
}
