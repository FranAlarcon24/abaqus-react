import { useEffect, useState } from "react";

export default function useAuth() {
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  const clearToken = () => setToken("");

  return { token, setToken, clearToken };
}
