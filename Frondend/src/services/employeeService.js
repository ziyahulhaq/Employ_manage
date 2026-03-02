import api from "./api";

const fetchEmployees = async ({ page = 1, limit = 10, search = "" }) => {
  const { data } = await api.get("/api/employees", {
    params: { page, limit, search },
  });
  return data;
};

const fetchEmployeeById = async (id) => {
  const { data } = await api.get(`/api/employees/${id}`);
  return data;
};

const createEmployee = async (payload) => {
  const { data } = await api.post("/api/employees", payload, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

const updateEmployee = async (id, payload) => {
  const { data } = await api.put(`/api/employees/${id}`, payload, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export { fetchEmployees, fetchEmployeeById, createEmployee, updateEmployee };
