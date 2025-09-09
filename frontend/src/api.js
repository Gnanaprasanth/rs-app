import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getEmployees = () => API.get("/employees");

export const getEmployeeById = (id) => API.get(`/employees/${id}`);

export const createEmployee = (employeeData) =>
  API.post("/employees", employeeData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const updateEmployee = (id, employeeData) =>
  API.put(`/employees/${id}`, employeeData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const deleteEmployee = (id) => API.delete(`/employees/${id}`);
