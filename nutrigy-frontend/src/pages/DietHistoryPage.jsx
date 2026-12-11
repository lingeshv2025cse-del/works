import React, { useCallback, useEffect, useState } from "react";
import { Card, DatePicker, Space, Typography, Row, Col, message, Button } from "antd";
import { CalendarOutlined, ReloadOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import AppLayout from "../components/common/AppLayout";
import MealLogList from "../components/tracker/MealLogList";
import StatCard from "../components/common/StatCard";
import { useAuth } from "../context/AuthContext";
import { getTrackByDate } from "../api/trackApi";
import { sumTrackNutrients } from "../utils/nutrition";

const { Title, Text } = Typography;

export default function DietHistoryPage() {
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msgApi, contextHolder] = message.useMessage();

  const fetchHistory = useCallback(async () => {
    if (!user?._id) return;
    setLoading(true);
    try {
      const data = await getTrackByDate(user._id, selectedDate.toDate());
      setTracks(data);
    } catch (err) {
      msgApi.error(err.message || "Could not fetch diet history.");
    } finally {
      setLoading(false);
    }
  }, [user?._id, selectedDate, msgApi]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const totals = sumTrackNutrients(tracks);

  return (
    <AppLayout>
      {contextHolder}

      <Card style={{ marginBottom: 20 }} styles={{ body: { padding: 24 } }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div>
            <div className="ng-section-kicker">Calendar Archive</div>
            <Title level={2} style={{ margin: "0 0 4px" }}>
              Daily Track History
            </Title>
            <Text type="secondary">
              Pick any date to inspect your logged foods and scaled macro totals.
            </Text>
          </div>

          <Space>
            <DatePicker
              size="large"
              value={selectedDate}
              onChange={(d) => d && setSelectedDate(d)}
              allowClear={false}
              format="DD MMM YYYY"
            />
            <Button size="large" icon={<ReloadOutlined />} onClick={fetchHistory}>
              Reload
            </Button>
          </Space>
        </div>
      </Card>

      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        <Col xs={12} md={6}>
          <StatCard
            label="Total Energy"
            value={totals.calories}
            unit="kcal"
            icon={<CalendarOutlined />}
            accentColor="#f59e0b"
            softBg="rgba(245, 158, 11, 0.14)"
          />
        </Col>
        <Col xs={12} md={6}>
          <StatCard
            label="Protein"
            value={totals.protein}
            unit="g"
            icon={<CalendarOutlined />}
            accentColor="#10b981"
            softBg="rgba(16, 185, 129, 0.14)"
          />
        </Col>
        <Col xs={12} md={6}>
          <StatCard
            label="Carbs"
            value={totals.carbs}
            unit="g"
            icon={<CalendarOutlined />}
            accentColor="#3b82f6"
            softBg="rgba(59, 130, 246, 0.14)"
          />
        </Col>
        <Col xs={12} md={6}>
          <StatCard
            label="Fats"
            value={totals.fats}
            unit="g"
            icon={<CalendarOutlined />}
            accentColor="#f43f5e"
            softBg="rgba(244, 63, 94, 0.14)"
          />
        </Col>
      </Row>

      <MealLogList
        tracks={tracks}
        loading={loading}
        dateLabel={selectedDate.format("DD MMM YYYY")}
      />
    </AppLayout>
  );
}
