import React from "react";
import { FireOutlined, SafetyCertificateOutlined, LineChartOutlined, CheckCircleOutlined } from "@ant-design/icons";

export default function AuthShell({ children, wide = false }) {
  return (
    <div className="ng-auth-page">
      <aside className="ng-auth-hero">
        <div className="ng-auth-orb ng-auth-orb--one" />
        <div className="ng-auth-orb ng-auth-orb--two" />

        <div className="ng-brand-mark">
          <div className="ng-brand-icon">N</div>
          <div>
            <div className="ng-brand-title">Nutrigy</div>
            <div style={{ fontSize: 12, color: "#6ee7b7", fontWeight: 600 }}>
              Personal Diet & Nutrition OS
            </div>
          </div>
        </div>

        <div className="ng-auth-hero-copy">
          <div className="ng-auth-pill">
            <CheckCircleOutlined /> Role-Based Wellness Platform
          </div>
          <h1 className="ng-auth-hero-title">
            Precision nutrition for <span>every meal</span> you log.
          </h1>
          <p className="ng-auth-hero-sub">
            Track daily calories, protein, carbs, and 13+ micronutrients seamlessly, or switch to
            the Admin Studio to curate verified Indian dishes, grains, and fruits.
          </p>

          <div className="ng-auth-feature-grid">
            <div className="ng-auth-feature-card">
              <h4>
                <FireOutlined style={{ color: "#fbbf24", marginRight: 6 }} />
                Live Macro Rings
              </h4>
              <p>Dynamic calorie & macro targets scaled to your daily meal servings.</p>
            </div>
            <div className="ng-auth-feature-card">
              <h4>
                <LineChartOutlined style={{ color: "#34d399", marginRight: 6 }} />
                Date Track History
              </h4>
              <p>Inspect any calendar day via Nutrigy&apos;s MongoDB meal log API.</p>
            </div>
            <div className="ng-auth-feature-card">
              <h4>
                <SafetyCertificateOutlined style={{ color: "#60a5fa", marginRight: 6 }} />
                Admin Dish Studio
              </h4>
              <p>Dedicated admin role workflow for publishing rich nutritional entries.</p>
            </div>
            <div className="ng-auth-feature-card">
              <h4>
                <CheckCircleOutlined style={{ color: "#f472b6", marginRight: 6 }} />
                CORS Express Sync
              </h4>
              <p>Direct JWT-secured connection to http://localhost:3000/api.</p>
            </div>
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 2, fontSize: 12.5, color: "rgba(226,232,240,0.65)" }}>
          Nutrigy Frontend • Connected via CORS to Express + MongoDB
        </div>
      </aside>

      <main className="ng-auth-panel">
        <div className={`ng-auth-card ng-animate-up ${wide ? "ng-auth-card--wide" : ""}`}>
          {children}
        </div>
      </main>
    </div>
  );
}
