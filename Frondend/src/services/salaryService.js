import api from "./api";

const addSalaryRecord = async (payload) => {
  const { data } = await api.post("/api/salaries", payload);
  return data;
};

const fetchSalaryHistory = async (employeeId) => {
  const { data } = await api.get(`/api/salaries/${employeeId}`);
  return data;
};

const fetchMySalaryHistory = async () => {
  const { data } = await api.get("/api/salaries/my");
  return data;
};

export { addSalaryRecord, fetchSalaryHistory, fetchMySalaryHistory };
