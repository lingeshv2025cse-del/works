import React from "react";
import { Card, Progress, Typography, Tag } from "antd";

const { Title, Text } = Typography;

export default function MacroSummary({ totals, targets }) {
  const caloriePct = Math.min(
    100,
    Math.round(((totals.calories || 0) / (targets.targetCalories || 2000)) * 100)
  );
  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (caloriePct / 100) * circumference;

  const remaining = Math.max(0, (targets.targetCalories || 2000) - (totals.calories || 0));

  const macroRows = [
    {
      label: "Protein",
      current: totals.protein,
      target: targets.proteinTarget,
      color: "#10b981",
      unit: "g",
    },
    {
      label: "Carbohydrates",
      current: totals.carbs,
      target: targets.carbsTarget,
      color: "#3b82f6",
      unit: "g",
    },
    {
      label: "Healthy Fats",
      current: totals.fats,
      target: targets.fatsTarget,
      color: "#f43f5e",
      unit: "g",
    },
    {
      label: "Dietary Fiber",
      current: totals.fiber,
      target: targets.fiberTarget,
      color: "#14b8a6",
      unit: "g",
    },
  ];

  return (
    <Card
      style={{ height: "100%" }}
      styles={{ body: { padding: 24 } }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div>
          <div className="ng-section-kicker">Daily Nutrition Budget</div>
          <Title level={4} style={{ margin: 0 }}>
            Calorie & Macro Balance
          </Title>
        </div>
        <Tag color="green" style={{ borderRadius: 999, padding: "2px 12px", fontWeight: 600 }}>
          {remaining} kcal left
        </Tag>
      </div>

      <div className="ng-macro-ring-wrap">
        <div className="ng-ring-box">
          <svg className="ng-ring-svg" width="176" height="176">
            <circle
              cx="88"
              cy="88"
              r={radius}
              fill="transparent"
              stroke="#e7f1ec"
              strokeWidth="14"
            />
            <circle
              cx="88"
              cy="88"
              r={radius}
              fill="transparent"
              stroke="url(#ngKcalGrad)"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.16, 1, 0.3, 1)" }}
            />
            <defs>
              <linearGradient id="ngKcalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>
          </svg>
          <div className="ng-ring-center">
            <span className="ng-ring-kcal">{totals.calories}</span>
            <span className="ng-ring-unit">of {targets.targetCalories} kcal</span>
          </div>
        </div>

        <div className="ng-macro-bars">
          {macroRows.map((row) => {
            const pct = Math.min(100, Math.round(((row.current || 0) / (row.target || 1)) * 100));
            return (
              <div key={row.label}>
                <div className="ng-macro-row-head">
                  <span>{row.label}</span>
                  <Text className="ng-mono" style={{ fontSize: 12.5 }}>
                    {row.current}
                    {row.unit} / {row.target}
                    {row.unit}
                  </Text>
                </div>
                <Progress
                  percent={pct}
                  showInfo={false}
                  strokeColor={row.color}
                  trailColor="#edf5f1"
                  strokeLinecap="round"
                  size={["100%", 9]}
                />
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
