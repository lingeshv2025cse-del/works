import React from "react";
import { Result, Button } from "antd";
import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24 }}>
      <Result
        status="404"
        title="404 — Page Not Found"
        subTitle="The Nutrigy route you requested does not exist."
        extra={
          <Button type="primary" className="ng-btn-primary" onClick={() => navigate("/")}>
            Go Home
          </Button>
        }
      />
    </div>
  );
}
