import React from "react";
import { Progress } from "antd";

export default function StatCard({
  label,
  value,
  unit = "",
  meta,
  icon,
  accentColor = "#059669",
  softBg = "rgba(16, 185, 129, 0.12)",
  percent,
}) {
  return (
    <div className="ng-stat-card">
      <div className="ng-stat-top">
        <span className="ng-stat-label">{label}</span>
        <div
          className="ng-stat-icon"
          style={{ background: softBg, color: accentColor }}
        >
          {icon}
        </div>
      </div>

      <div className="ng-stat-value">
        {value}
        {unit && (
          <span
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "#64748b",
              marginLeft: 5,
            }}
          >
            {unit}
          </span>
        )}
      </div>

      {meta && <div className="ng-stat-meta">{meta}</div>}

      {typeof percent === "number" && (
        <Progress
          percent={Math.min(100, Math.round(percent))}
          showInfo={false}
          strokeColor={accentColor}
          trailColor="#eaf2ee"
          size="small"
          style={{ marginTop: 10 }}
        />
      )}
    </div>
  );
}
