import api from "./api";

export const login = async (userData) => {
  const { data } = await api.post("/auth/login", userData);
  return data;
};

export const signup = async (userData) => {
  const { data } = await api.post("/auth/signup", userData);
  return data;
};