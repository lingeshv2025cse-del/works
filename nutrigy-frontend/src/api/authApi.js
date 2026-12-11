import { apiRequest } from "./client";

/**
 * POST http://localhost:3000/api/users/login
 * Backend returns 201 { message, token } on success,
 * or 200 plain text ("Password not valid" / "Email not found") on invalid credentials.
 */
export async function loginUser({ email, password }) {
  const data = await apiRequest("/api/users/login", {
    method: "POST",
    body: { email, password },
  });

  if (!data || typeof data !== "object" || !data.token) {
    const message =
      typeof data === "string" && data.trim()
        ? data.trim()
        : data?.message || "Invalid email or password";
    throw new Error(message);
  }

  return data;
}

/**
 * POST http://localhost:3000/api/users/register
 */
export async function registerUser(payload) {
  const data = await apiRequest("/api/users/register", {
    method: "POST",
    body: {
      name: payload.name,
      age: Number(payload.age),
      email: payload.email,
      password: payload.password,
      height: Number(payload.height),
      weight: Number(payload.weight),
      role: payload.role || "user",
    },
  });

  return data;
}
