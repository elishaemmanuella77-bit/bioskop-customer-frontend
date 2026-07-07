import axiosInstance from "./axiosInstance";

export const filmService = {
  getAll: () => axiosInstance.get("/api/films"),
  getById: (id) => axiosInstance.get(`/api/films/${id}`),
};

export const jadwalService = {
  getAll: () => axiosInstance.get("/api/jadwal"),
  getById: (id) => axiosInstance.get(`/api/jadwal/${id}`),
};

export const customerService = {
  create: (payload) => axiosInstance.post("/api/customers", payload),
  getAll: () => axiosInstance.get("/api/customers"),
  getById: (id) => axiosInstance.get(`/api/customers/${id}`),
};

export const transaksiService = {
  create: (payload) => axiosInstance.post("/api/transaksi", payload),
  createPublicPurchase: (payload) => axiosInstance.post("/api/public/transaksi", payload),
  getById: (id) => axiosInstance.get(`/api/transaksi/${id}`),
};

export const tiketService = {
  getAll: () => axiosInstance.get("/api/tiket"),
  getById: (id) => axiosInstance.get(`/api/tiket/${id}`),
  searchPublic: (keyword) => axiosInstance.get("/api/public/tiket/search", { params: { keyword } }),
};
