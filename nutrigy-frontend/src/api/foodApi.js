import { apiRequest } from "./client";

/**
 * Note: Backend routes for foods are defined in foodRoutes.js (/foods, /foods/:name, /addnewdish)
 * and mounted in app.js under /api/foods (currently `app.use("api/foods", foodRoutes)` in untouched backend).
 */
export async function getAllFoods() {
  try {
    const data = await apiRequest("/api/foods/foods", {
      method: "GET",
      auth: true,
    });
    return Array.isArray(data) ? data : [];
  } catch (err) {
    if (err.status === 404) {
      err.isFoodRouteMount404 = true;
    }
    throw err;
  }
}

export async function searchFoodsByName(name) {
  const trimmed = encodeURIComponent(name.trim());
  try {
    const data = await apiRequest(`/api/foods/foods/${trimmed}`, {
      method: "GET",
      auth: true,
    });
    return Array.isArray(data) ? data : [];
  } catch (err) {
    if (err.status === 404) {
      err.isFoodRouteMount404 = true;
    }
    throw err;
  }
}

export async function addNewDish(dishPayload) {
  try {
    return await apiRequest("/api/foods/addnewdish", {
      method: "POST",
      auth: true,
      body: dishPayload,
    });
  } catch (err) {
    if (err.status === 404) {
      err.isFoodRouteMount404 = true;
    }
    throw err;
  }
}
