import React, { useMemo, useState } from "react";
import { Input, Segmented, Row, Col, Empty, Spin, Space, Button } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import FoodCard from "./FoodCard";
import FoodDetailModal from "./FoodDetailModal";

const CATEGORIES = ["All", "Fruits", "Indian Dishes", "Grains"];

export default function FoodExplorer({
  foods,
  loading,
  onSearch,
  onReset,
  onLogMeal,
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [dietFilter, setDietFilter] = useState("all");
  const [selectedFood, setSelectedFood] = useState(null);

  const filteredFoods = useMemo(() => {
    return (foods || []).filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      const matchesDiet = dietFilter === "all" || item.foodType === dietFilter;
      const matchesLocalQuery =
        !query.trim() || item.name?.toLowerCase().includes(query.trim().toLowerCase());
      return matchesCat && matchesDiet && matchesLocalQuery;
    });
  }, [foods, category, dietFilter, query]);

  const handleSearchTrigger = (value) => {
    const trimmed = value.trim();
    if (!trimmed) {
      onReset?.();
    } else {
      onSearch?.(trimmed);
    }
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 20,
          padding: 16,
          borderRadius: 18,
          background: "#ffffff",
          border: "1px solid var(--ng-border)",
        }}
      >
        <Space wrap size={12} style={{ flex: 1 }}>
          <Input.Search
            allowClear
            size="large"
            placeholder="Search dishes, fruits, grains..."
            prefix={<SearchOutlined style={{ color: "#94a3b8" }} />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onSearch={handleSearchTrigger}
            style={{ width: 290, maxWidth: "100%" }}
          />
          <Segmented
            options={CATEGORIES}
            value={category}
            onChange={setCategory}
          />
        </Space>

        <Space wrap>
          <Segmented
            value={dietFilter}
            onChange={setDietFilter}
            options={[
              { label: "All Types", value: "all" },
              { label: "Vegetarian", value: "vegetarian" },
              { label: "Non-Veg", value: "non-vegetarian" },
            ]}
          />
          <Button
            icon={<ReloadOutlined />}
            onClick={() => {
              setQuery("");
              setCategory("All");
              setDietFilter("all");
              onReset?.();
            }}
          >
            Refresh
          </Button>
        </Space>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "64px 0" }}>
          <Spin size="large" />
        </div>
      ) : filteredFoods.length === 0 ? (
        <Empty
          description="No matching dishes found"
          style={{
            padding: 48,
            background: "#fff",
            borderRadius: 18,
            border: "1px solid var(--ng-border)",
          }}
        />
      ) : (
        <Row gutter={[18, 18]}>
          {filteredFoods.map((food) => (
            <Col key={food._id || food.name} xs={24} sm={12} lg={8} xl={6}>
              <FoodCard
                food={food}
                onInspect={setSelectedFood}
                onLogMeal={onLogMeal}
              />
            </Col>
          ))}
        </Row>
      )}

      <FoodDetailModal
        food={selectedFood}
        open={Boolean(selectedFood)}
        onClose={() => setSelectedFood(null)}
        onLogMeal={onLogMeal}
      />
    </div>
  );
}
