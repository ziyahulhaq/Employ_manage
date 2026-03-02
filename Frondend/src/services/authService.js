import api from "./api";

const registerUser = async (payload) => {
  const { data } = await api.post("/api/auth/register", payload);
  return data;
};

const loginUser = async (payload) => {
  const { data } = await api.post("/api/auth/login", payload);
  return data;
};

const getProfile = async () => {
  const { data } = await api.get("/api/auth/me");
  return data;
};

export { registerUser, loginUser, getProfile };
