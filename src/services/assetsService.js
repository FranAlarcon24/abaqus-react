import apiClient from "../api/apiClient";

export const searchAssets = (query) => {
  if (!query) return apiClient.get(`/assets/`);
  return apiClient.get(`/assets/search/`, { params: { query } });
};

export const getMarketData = (ticker) =>
  apiClient.get(`/assets/${encodeURIComponent(ticker)}/market-data/`, { params: { currency: "USD" } });