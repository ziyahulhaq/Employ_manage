import api from "./api";

const fetchDepartments = async () => {
  const { data } = await api.get("/api/departments");
  return data;
};

const createDepartment = async (name) => {
  const { data } = await api.post("/api/departments", { name });
  return data;
};

const deleteDepartment = async (id) => {
  const { data } = await api.delete(`/api/departments/${id}`);
  return data;
};

export { fetchDepartments, createDepartment, deleteDepartment };
