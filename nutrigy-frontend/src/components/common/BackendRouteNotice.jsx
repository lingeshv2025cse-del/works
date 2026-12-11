import React from "react";
import { Alert, Button, Space } from "antd";
import { WarningOutlined } from "@ant-design/icons";

export default function BackendRouteNotice({ visible, onUseSampleCatalog, usingSamples }) {
  if (!visible) return null;

  return (
    <Alert
      type="warning"
      showIcon
      icon={<WarningOutlined />}
      style={{ marginBottom: 20, borderRadius: 16 }}
      message="Backend Food Route Mount Notice (Untouched Backend Mode)"
      description={
        <Space direction="vertical" size={6}>
          <span>
            The Express backend in <code>nutify_clone/app.js</code> mounts food routes as{" "}
            <code>app.use("api/foods", foodRoutes)</code> (missing the leading <code>/</code>), so{" "}
            <code>/api/foods/*</code> returns HTTP 404 while <code>/api/users/*</code> and{" "}
            <code>/api/tracks/*</code> work normally.
          </span>
          {onUseSampleCatalog && !usingSamples && (
            <Button size="small" type="primary" onClick={onUseSampleCatalog}>
              Preview UI with Sample Food Catalog
            </Button>
          )}
        </Space>
      }
    />
  );
}
