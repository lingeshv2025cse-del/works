import React, { useEffect, useState } from "react";
import { Modal, Form, Select, InputNumber, DatePicker, Alert, Typography, Space } from "antd";
import dayjs from "dayjs";
import { scaleFoodNutrients, formatBackendTrackDate } from "../../utils/nutrition";
import { addFoodToTrack } from "../../api/trackApi";
import { useAuth } from "../../context/AuthContext";

const { Text } = Typography;

export default function LogMealModal({
  open,
  onClose,
  foods = [],
  initialFood = null,
  selectedDate,
  onSuccess,
}) {
  const { user } = useAuth();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [pickedFoodId, setPickedFoodId] = useState(null);
  const [quantity, setQuantity] = useState(100);

  useEffect(() => {
    if (open) {
      setErrorMsg("");
      const defaultFood = initialFood || foods[0] || null;
      const defaultQty = defaultFood?.servingSize || 100;
      setPickedFoodId(defaultFood?._id || null);
      setQuantity(defaultQty);
      form.setFieldsValue({
        foodId: defaultFood?._id || "",
        quantity: defaultQty,
        date: selectedDate ? dayjs(selectedDate) : dayjs(),
      });
    }
  }, [open, initialFood, foods, selectedDate, form]);

  const activeFood = foods.find((f) => f._id === pickedFoodId) || initialFood;
  const preview = scaleFoodNutrients(activeFood, quantity);

  const handleSubmit = async (values) => {
    setErrorMsg("");
    if (String(values.foodId).startsWith("sample-")) {
      setErrorMsg(
        "Sample preview items do not have a MongoDB ObjectId. Please log an item from your MongoDB foods collection or paste a valid MongoDB Food ObjectId."
      );
      return;
    }

    setLoading(true);
    try {
      const dateObj = values.date ? values.date.toDate() : new Date();
      await addFoodToTrack({
        userId: user._id,
        foodId: values.foodId.trim(),
        quantity: values.quantity,
        date: formatBackendTrackDate(dateObj),
      });
      onSuccess?.();
      onClose();
    } catch (err) {
      setErrorMsg(err.message || "Could not log food track.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      title="Log Meal to Personal Diet Track"
      onCancel={onClose}
      onOk={() => form.submit()}
      okText="Save to Track"
      confirmLoading={loading}
      okButtonProps={{ className: "ng-btn-primary" }}
      destroyOnClose
    >
      {errorMsg && (
        <Alert type="error" showIcon message={errorMsg} style={{ marginBottom: 14 }} />
      )}

      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item
          label="Select Dish or Paste MongoDB Food ID"
          name="foodId"
          rules={[{ required: true, message: "Please select or enter a food ID" }]}
        >
          {foods.length > 0 ? (
            <Select
              showSearch
              optionFilterProp="label"
              placeholder="Choose a dish"
              onChange={(val) => setPickedFoodId(val)}
              options={foods.map((f) => ({
                label: `${f.name} (${f.calories} kcal / ${f.servingSize || 100}${f.servingUnit || "g"})`,
                value: f._id,
              }))}
            />
          ) : (
            <Select
              mode="tags"
              maxCount={1}
              placeholder="Enter MongoDB foodId"
              onChange={(val) => setPickedFoodId(val?.[0])}
            />
          )}
        </Form.Item>

        <Space size={12} style={{ display: "flex" }}>
          <Form.Item
            label={`Quantity (${activeFood?.servingUnit || "g"})`}
            name="quantity"
            style={{ flex: 1 }}
            rules={[{ required: true, message: "Quantity is required" }]}
          >
            <InputNumber
              min={1}
              max={5000}
              style={{ width: "100%" }}
              onChange={(val) => setQuantity(val || 0)}
            />
          </Form.Item>

          <Form.Item
            label="Track Date"
            name="date"
            style={{ flex: 1 }}
            rules={[{ required: true, message: "Date is required" }]}
          >
            <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
          </Form.Item>
        </Space>

        {activeFood && (
          <div
            style={{
              padding: 14,
              borderRadius: 14,
              background: "var(--ng-surface-muted)",
              border: "1px solid var(--ng-border)",
            }}
          >
            <Text strong style={{ display: "block", marginBottom: 6 }}>
              Estimated Intake for {quantity} {activeFood.servingUnit || "g"}
            </Text>
            <Space size="large" wrap>
              <Text className="ng-mono">
                <strong>{preview.calories}</strong> kcal
              </Text>
              <Text className="ng-mono">
                <strong>{preview.protein}g</strong> P
              </Text>
              <Text className="ng-mono">
                <strong>{preview.carbs}g</strong> C
              </Text>
              <Text className="ng-mono">
                <strong>{preview.fats}g</strong> F
              </Text>
            </Space>
          </div>
        )}
      </Form>
    </Modal>
  );
}
