import api from "./api";

const getMyRepositories = async () => {
  const { data } = await api.get("/repos/me");
  return data;
};


const createRepository = async (repoData) => {
  const { data } = await api.post("/repos/create", repoData);
  return data;
};

export { getMyRepositories, createRepository };