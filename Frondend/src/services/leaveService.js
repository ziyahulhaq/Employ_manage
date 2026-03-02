import api from "./api";

const fetchLeaves = async (status = "") => {
  const { data } = await api.get("/api/leaves", {
    params: status ? { status } : undefined,
  });
  return data;
};

const fetchMyLeaves = async () => {
  const { data } = await api.get("/api/leaves/my");
  return data;
};

const applyMyLeave = async (payload) => {
  const { data } = await api.post("/api/leaves/apply", payload);
  return data;
};

const applyLeaveForEmployee = async (payload) => {
  const { data } = await api.post("/api/leaves/apply-for-employee", payload);
  return data;
};

const updateLeaveStatus = async (id, status) => {
  const { data } = await api.patch(`/api/leaves/${id}/status`, { status });
  return data;
};

export { fetchLeaves, fetchMyLeaves, applyMyLeave, applyLeaveForEmployee, updateLeaveStatus };
