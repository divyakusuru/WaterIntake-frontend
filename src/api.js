const API_URL = import.meta.env.VITE_API_URL;

const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};

// Authentication
export const registerUser = (userData) =>
  request("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });

export const loginUser = (userData) =>
  request("/auth/login", {
    method: "POST",
    body: JSON.stringify(userData),
  });

// User
export const getProfile = () =>
  request("/users/profile");

// Intake
export const addIntake = (amount) =>
  request("/intake", {
    method: "POST",
    body: JSON.stringify({ amount }),
  });

export const getTodayIntake = () =>
  request("/intake/today");

export const getHistory = () =>
  request("/intake/history");

export const deleteIntake = (id) =>
  request(`/intake/${id}`, {
    method: "DELETE",
  });

// Admin
export const getUsers = () =>
  request("/admin/users");

export const getUserIntake = (userId) =>
  request(`/admin/users/${userId}/intake`);

export const updateUserGoal = (userId, dailyGoal) =>
  request(`/admin/users/${userId}/goal`, {
    method: "PUT",
    body: JSON.stringify({ dailyGoal }),
  });

export const deleteUser = (userId) =>
  request(`/admin/users/${userId}`, {
    method: "DELETE",
  });