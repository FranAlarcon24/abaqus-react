import apiClient from "../api/apiClient";

// Portfolio endpoints
export const getPortfolioValue = async () => {
  try {
    return await apiClient.get("/portfolios/value/", { params: { currency: "USD" } });
  } catch (error) {
    throw normalizeError(error);
  }
};

export const getPortfolioPerformance = async () => {
  try {
    return await apiClient.get("/portfolios/performance/ytd/", { params: { currency: "USD" } });
  } catch (error) {
    throw normalizeError(error);
  }
};

export const getReturnsYTD = async () => {
  try {
    return await apiClient.get("/portfolios/returns/ytd/", { params: { currency: "USD" } });
  } catch (error) {
    throw normalizeError(error);
  }
};

export const getCashBalance = async () => {
  try {
    return await apiClient.get("/accounts/cash-balance/");
  } catch (error) {
    throw normalizeError(error);
  }
};

export const getPositions = async () => {
  try {
    return await apiClient.get("/portfolios/positions/", { params: { currency: "USD" } });
  } catch (error) {
    throw normalizeError(error);
  }
};

function normalizeError(error) {
  const status = error?.response?.status;
  const data = error?.response?.data;
  const msg =
    (typeof data === "string" && data) ||
    data?.error || data?.detail || data?.message ||
    error.message || "Request failed";
  return new Error(`[${status || "no-status"}] ${msg}`);
}