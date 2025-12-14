import { axiosInstance } from "@/lib/axios";

export const getUsers = async () => {
  const res = await axiosInstance.get("/users");
  return res?.data;
};

export const createUser = async (data) => {
  const res = await axiosInstance.post("/users", data);
  return res?.data;
};

export const updateUser = async (id, data) => {
  const res = await axiosInstance.put(`/users/${id}`, data);
  return res?.data;
};

export const deleteUser = async (id) => {
  await axiosInstance.delete(`/users/${id}`);
};
