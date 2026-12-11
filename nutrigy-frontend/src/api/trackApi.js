import { apiRequest } from "./client";
import { formatBackendTrackDate, formatDateParamForBackend } from "../utils/nutrition";

/**
 * POST http://localhost:3000/api/tracks/addfoodTrack
 */
export async function addFoodToTrack({ userId, foodId, quantity, date = new Date() }) {
  return apiRequest("/api/tracks/addfoodTrack", {
    method: "POST",
    auth: true,
    body: {
      userId,
      foodId,
      quantity: Number(quantity),
      date: typeof date === "string" ? date : formatBackendTrackDate(date),
    },
  });
}

/**
 * GET http://localhost:3000/api/tracks/mytrack/:id
 */
export async function getLatestTrack(userId) {
  return apiRequest(`/api/tracks/mytrack/${encodeURIComponent(userId)}`, {
    method: "GET",
    auth: true,
  });
}

/**
 * GET http://localhost:3000/api/tracks/myTrack/:id/:date
 */
export async function getTrackByDate(userId, date = new Date()) {
  const dateParam = formatDateParamForBackend(date);
  const data = await apiRequest(
    `/api/tracks/myTrack/${encodeURIComponent(userId)}/${encodeURIComponent(dateParam)}`,
    {
      method: "GET",
      auth: true,
    }
  );
  return Array.isArray(data) ? data : [];
}
