import api from "./api";

const fetchDashboardStats = async () => {
  const { data } = await api.get("/api/dashboard/stats");
  return data;
};

export { fetchDashboardStats };
