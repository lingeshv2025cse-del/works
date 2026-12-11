import React, { useCallback, useEffect, useState } from "react";
import { message, Typography } from "antd";
import AppLayout from "../components/common/AppLayout";
import BackendRouteNotice from "../components/common/BackendRouteNotice";
import FoodExplorer from "../components/foods/FoodExplorer";
import LogMealModal from "../components/tracker/LogMealModal";
import { getAllFoods, searchFoodsByName } from "../api/foodApi";
import { SAMPLE_FOOD_CATALOG } from "../utils/nutrition";

const { Title, Text } = Typography;

export default function FoodLibraryPage() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [foodMount404, setFoodMount404] = useState(false);
  const [usingSamples, setUsingSamples] = useState(false);
  const [logFood, setLogFood] = useState(null);
  const [msgApi, contextHolder] = message.useMessage();

  const fetchAll = useCallback(async () => {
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
        msgApi.error(err.message || "Failed to load food catalog.");
      }
    } finally {
      setLoading(false);
    }
  }, [msgApi]);

  const handleSearch = async (query) => {
    if (usingSamples) return;
    setLoading(true);
    try {
      const data = await searchFoodsByName(query);
      setFoods(data);
    } catch (err) {
      if (err.isFoodRouteMount404) {
        setFoodMount404(true);
      } else {
        msgApi.error(err.message || "Search failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return (
    <AppLayout>
      {contextHolder}

      <div style={{ marginBottom: 20 }}>
        <div className="ng-section-kicker">Nutrition Database</div>
        <Title level={2} style={{ margin: "0 0 4px" }}>
          Food & Dish Explorer
        </Title>
        <Text type="secondary">
          Browse verified Fruits, Indian Dishes, and Grains, inspect full micronutrient profiles,
          and log servings directly to your daily tracker.
        </Text>
      </div>

      <BackendRouteNotice
        visible={foodMount404}
        usingSamples={usingSamples}
        onUseSampleCatalog={() => {
          setFoods(SAMPLE_FOOD_CATALOG);
          setUsingSamples(true);
        }}
      />

      <FoodExplorer
        foods={foods}
        loading={loading}
        onSearch={handleSearch}
        onReset={fetchAll}
        onLogMeal={(food) => setLogFood(food)}
      />

      <LogMealModal
        open={Boolean(logFood)}
        onClose={() => setLogFood(null)}
        foods={foods}
        initialFood={logFood}
        onSuccess={() => msgApi.success("Food item added to your track!")}
      />
    </AppLayout>
  );
}
