import React, { useCallback, useEffect, useState } from "react";
import { Row, Col, Button, Space, DatePicker, message } from "antd";
import {
  FireOutlined,
  ThunderboltOutlined,
  ExperimentOutlined,
  PlusOutlined,
  CompassOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import AppLayout from "../components/common/AppLayout";
import StatCard from "../components/common/StatCard";
import BackendRouteNotice from "../components/common/BackendRouteNotice";
import MacroSummary from "../components/tracker/MacroSummary";
import HealthCalculator from "../components/tracker/HealthCalculator";
import MealLogList from "../components/tracker/MealLogList";
import LogMealModal from "../components/tracker/LogMealModal";
import { useAuth } from "../context/AuthContext";
import { getTrackByDate } from "../api/trackApi";
import { getAllFoods } from "../api/foodApi";
import {
  computeHealthMetrics,
  SAMPLE_FOOD_CATALOG,
  sumTrackNutrients,
} from "../utils/nutrition";

export default function UserDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [tracks, setTracks] = useState([]);
  const [tracksLoading, setTracksLoading] = useState(false);

  const [foods, setFoods] = useState([]);
  const [foodMount404, setFoodMount404] = useState(false);
  const [usingSamples, setUsingSamples] = useState(false);

  const [logModalOpen, setLogModalOpen] = useState(false);
  const [msgApi, contextHolder] = message.useMessage();

  const loadTracks = useCallback(async () => {
    if (!user?._id) return;
    setTracksLoading(true);
    try {
      const data = await getTrackByDate(user._id, selectedDate.toDate());
      setTracks(data);
    } catch (err) {
      msgApi.error(err.message || "Could not load today's meal track.");
    } finally {
      setTracksLoading(false);
    }
  }, [user?._id, selectedDate, msgApi]);

  const loadFoods = useCallback(async () => {
    try {
      const data = await getAllFoods();
      setFoods(data);
      setFoodMount404(false);
    } catch (err) {
      if (err.isFoodRouteMount404) {
        setFoodMount404(true);
      }
    }
  }, []);

  useEffect(() => {
    loadTracks();
  }, [loadTracks]);

  useEffect(() => {
    loadFoods();
  }, [loadFoods]);

  const totals = sumTrackNutrients(tracks);
  const targets = computeHealthMetrics({
    age: user?.age,
    height: user?.height,
    weight: user?.weight,
    activity: user?.activity,
    goal: user?.goal,
  });

  return (
    <AppLayout>
      {contextHolder}

      <section className="ng-hero-banner">
        <div className="ng-hero-grid">
          <div>
            <div className="ng-hero-badge">Nutrigy Personal Diet Studio</div>
            <h1 className="ng-hero-title">
              Hello, {user?.name || "Member"} — stay aligned with your daily macros
            </h1>
            <p className="ng-hero-subtitle">
              Your daily calorie target is <strong>{targets.targetCalories} kcal</strong> based on
              your body metrics. Log meals below or inspect any date&apos;s intake.
            </p>
          </div>

          <Space wrap>
            <DatePicker
              value={selectedDate}
              onChange={(d) => d && setSelectedDate(d)}
              allowClear={false}
              format="DD MMM YYYY"
              size="large"
            />
            <Button
              size="large"
              icon={<CompassOutlined />}
              onClick={() => navigate("/foods")}
              style={{
                background: "rgba(255,255,255,0.14)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.28)",
              }}
            >
              Explore Foods
            </Button>
            <Button
              type="primary"
              size="large"
              icon={<PlusOutlined />}
              className="ng-btn-primary"
              onClick={() => setLogModalOpen(true)}
            >
              Log Meal
            </Button>
          </Space>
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

      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            label="Calories Consumed"
            value={totals.calories}
            unit="kcal"
            meta={`Target: ${targets.targetCalories} kcal`}
            icon={<FireOutlined />}
            accentColor="#f59e0b"
            softBg="rgba(245, 158, 11, 0.14)"
            percent={(totals.calories / targets.targetCalories) * 100}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            label="Protein Intake"
            value={totals.protein}
            unit="g"
            meta={`Target: ${targets.proteinTarget}g`}
            icon={<ThunderboltOutlined />}
            accentColor="#10b981"
            softBg="rgba(16, 185, 129, 0.14)"
            percent={(totals.protein / targets.proteinTarget) * 100}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            label="Carbohydrates"
            value={totals.carbs}
            unit="g"
            meta={`Target: ${targets.carbsTarget}g`}
            icon={<ExperimentOutlined />}
            accentColor="#3b82f6"
            softBg="rgba(59, 130, 246, 0.14)"
            percent={(totals.carbs / targets.carbsTarget) * 100}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            label="Meals Logged"
            value={tracks.length}
            unit="items"
            meta={`Date: ${selectedDate.format("DD/MM/YYYY")}`}
            icon={<PlusOutlined />}
            accentColor="#14b8a6"
            softBg="rgba(20, 184, 166, 0.14)"
          />
        </Col>
      </Row>

      <Row gutter={[20, 20]} style={{ marginBottom: 20 }}>
        <Col xs={24} xl={13}>
          <MacroSummary totals={totals} targets={targets} />
        </Col>
        <Col xs={24} xl={11}>
          <HealthCalculator />
        </Col>
      </Row>

      <MealLogList
        tracks={tracks}
        loading={tracksLoading}
        dateLabel={selectedDate.format("DD MMM YYYY")}
        onOpenLogModal={() => setLogModalOpen(true)}
      />

      <LogMealModal
        open={logModalOpen}
        onClose={() => setLogModalOpen(false)}
        foods={foods}
        selectedDate={selectedDate.toDate()}
        onSuccess={() => {
          msgApi.success("Food item added to your track!");
          loadTracks();
        }}
      />
    </AppLayout>
  );
}
