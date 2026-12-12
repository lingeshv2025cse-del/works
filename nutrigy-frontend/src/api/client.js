const rawConfiguredUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, "");
const configuredApiUrl = rawConfiguredUrl
  ? /^https?:\/\//i.test(rawConfiguredUrl)
    ? rawConfiguredUrl
    : `https://${rawConfiguredUrl}`
  : "";
const isLocalHost =
  typeof window !== "undefined" &&
  (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");

export const API_BASE_URL = configuredApiUrl || (isLocalHost ? "http://localhost:3000" : "");

const TOKEN_STORAGE_KEY = "nutrigy_auth_token";

export function getStoredToken() {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

export async function apiRequest(path, options = {}) {
  const { method = "GET", body, auth = false, headers: customHeaders = {} } = options;

  const headers = {
    ...customHeaders,
  };

  if (body !== undefined && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  if (auth) {
    const token = getStoredToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      mode: "cors",
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (networkErr) {
    const err = new Error(
      `Cannot reach Nutrigy backend at ${API_BASE_URL}. Ensure the server is running and CORS is enabled.`
    );
    err.isNetworkError = true;
    err.cause = networkErr;
    throw err;
  }

  const contentType = response.headers.get("content-type") || "";
  const rawText = await response.text();

  if (contentType.includes("text/html") && path.startsWith("/api")) {
    const err = new Error(
      "API returned HTML instead of JSON. Set VITE_API_BASE_URL to your Render backend URL and redeploy the frontend."
    );
    err.status = response.status;
    throw err;
  }

  let parsedData = rawText;

  if (contentType.includes("application/json")) {
    try {
      parsedData = rawText ? JSON.parse(rawText) : null;
    } catch {
      parsedData = rawText;
    }
  } else {
    try {
      parsedData = rawText ? JSON.parse(rawText) : rawText;
    } catch {
      parsedData = rawText;
    }
  }

  if (!response.ok) {
    const message =
      (parsedData && typeof parsedData === "object" && (parsedData.message || parsedData.error)) ||
      (typeof parsedData === "string" && parsedData.trim()) ||
      `Request failed with status ${response.status}`;
    const err = new Error(message);
    err.status = response.status;
    err.data = parsedData;
    throw err;
  }

  return parsedData;
}
