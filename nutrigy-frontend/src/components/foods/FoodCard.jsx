import React from "react";
import { Button, Tag } from "antd";
import { EyeOutlined, PlusOutlined } from "@ant-design/icons";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80";

export default function FoodCard({ food, onInspect, onLogMeal }) {
  const isVeg = food.foodType === "vegetarian";

  return (
    <article className="ng-food-card">
      <div className="ng-food-thumb">
        <img
          src={food.image || FALLBACK_IMAGE}
          alt={food.name}
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
        <div className="ng-food-veg-badge">
          <span className={`ng-veg-dot ${isVeg ? "ng-veg-dot--veg" : "ng-veg-dot--nonveg"}`} />
          <span style={{ color: isVeg ? "#065f46" : "#991b1b" }}>
            {isVeg ? "Veg" : "Non-Veg"}
          </span>
        </div>
        <div className="ng-food-kcal-pill">{food.calories} kcal</div>
      </div>

      <div className="ng-food-body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
          <h3 className="ng-food-name">{food.name}</h3>
          <Tag
            style={{
              margin: 0,
              borderRadius: 999,
              fontSize: 11,
              background: "#ecfdf5",
              color: "#047857",
              borderColor: "#a7f3d0",
            }}
          >
            {food.category}
          </Tag>
        </div>

        <div className="ng-food-serving">
          Per {food.servingSize || 100} {food.servingUnit || "g"} serving
        </div>

        <div className="ng-macro-pills">
          <div className="ng-macro-pill">
            <strong>{food.protein}g</strong>
            <span>Protein</span>
          </div>
          <div className="ng-macro-pill">
            <strong>{food.carbs}g</strong>
            <span>Carbs</span>
          </div>
          <div className="ng-macro-pill">
            <strong>{food.fats}g</strong>
            <span>Fats</span>
          </div>
        </div>

        <div className="ng-food-actions">
          <Button
            icon={<EyeOutlined />}
            onClick={() => onInspect?.(food)}
            style={{ flex: 1 }}
          >
            Nutrients
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className="ng-btn-primary"
            onClick={() => onLogMeal?.(food)}
            style={{ flex: 1 }}
          >
            Log Meal
          </Button>
        </div>
      </div>
    </article>
  );
}
