import React, { useCallback, useEffect, useState } from "react";
import { Row, Col, Tabs, message } from "antd";
import {
  SafetyCertificateOutlined,
  AppleOutlined,
  PlusCircleOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import AppLayout from "../components/common/AppLayout";
import StatCard from "../components/common/StatCard";
import BackendRouteNotice from "../components/common/BackendRouteNotice";
import AddDishForm from "../components/admin/AddDishForm";
import AdminFoodCatalog from "../components/admin/AdminFoodCatalog";
import { useAuth } from "../context/AuthContext";
import { getAllFoods } from "../api/foodApi";
import { SAMPLE_FOOD_CATALOG } from "../utils/nutrition";

export default function AdminDashboardPage({ defaultTab = "catalog" }) {
  const { user } = useAuth();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [foodMount404, setFoodMount404] = useState(false);
  const [usingSamples, setUsingSamples] = useState(false);
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [msgApi, contextHolder] = message.useMessage();

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  const loadFoods = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllFoods();
      setFoods(data);
      setFoodMount404(false);
      setUsingSamples(false);
    } catch (err) {
      if (err.isFoodRouteMount404) {
        setFoodMount404(true);
      } else {
        msgApi.error(err.message || "Failed to load foods.");
      }
    } finally {
      setLoading(false);
    }
  }, [msgApi]);

  useEffect(() => {
    loadFoods();
  }, [loadFoods]);

  const vegCount = foods.filter((f) => f.foodType === "vegetarian").length;
  const indianCount = foods.filter((f) => f.category === "Indian Dishes").length;

  return (
    <AppLayout>
      {contextHolder}

      <section className="ng-hero-banner">
        <div className="ng-hero-grid">
          <div>
            <div className="ng-hero-badge">
              <SafetyCertificateOutlined /> Nutrigy Admin Control Center
            </div>
            <h1 className="ng-hero-title">
              Nutrition Catalog Studio — {user?.name || "Admin"}
            </h1>
            <p className="ng-hero-subtitle">
              Manage verified food items, inspect macro/micronutrient profiles, and publish new
              dishes to the Nutrigy MongoDB database via <code>adminMiddleware</code>.
            </p>
          </div>
        </div>
      </section>

      <BackendRouteNotice
        visible={foodMount404}
        usingSamples={usingSamples}
        onUseSampleCatalog={() => {
          setFoods(SAMPLE_FOOD_CATALOG);
          setUsingSamples(true);
        }}
      />

      <Row gutter={[16, 16]} style={{ marginBottom: 22 }}>
        <Col xs={24} sm={8}>
          <StatCard
            label="Total Dishes"
            value={foods.length}
            unit="items"
            meta="Published in catalog"
            icon={<AppleOutlined />}
            accentColor="#059669"
            softBg="rgba(5, 150, 105, 0.14)"
          />
        </Col>
        <Col xs={24} sm={8}>
          <StatCard
            label="Vegetarian Options"
            value={vegCount}
            unit="dishes"
            meta="Plant-forward nutrition"
            icon={<CheckCircleOutlined />}
            accentColor="#10b981"
            softBg="rgba(16, 185, 129, 0.14)"
          />
        </Col>
        <Col xs={24} sm={8}>
          <StatCard
            label="Indian Dishes"
            value={indianCount}
            unit="dishes"
            meta="Regional meal entries"
            icon={<PlusCircleOutlined />}
            accentColor="#f59e0b"
            softBg="rgba(245, 158, 11, 0.14)"
          />
        </Col>
      </Row>

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        size="large"
        items={[
          {
            key: "catalog",
            label: "Food Catalog Inventory",
            children: (
              <AdminFoodCatalog foods={foods} loading={loading} onRefresh={loadFoods} />
            ),
          },
          {
            key: "add",
            label: "Add New Dish",
            children: (
              <AddDishForm
                onDishCreated={() => {
                  msgApi.success("New dish published!");
                  loadFoods();
                }}
                onRouteError={() => setFoodMount404(true)}
              />
            ),
          },
        ]}
      />
    </AppLayout>
  );
}
