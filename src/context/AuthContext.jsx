import { useState } from "react";
import { AuthContext } from "./auth-context";

const tokenStorageKey = "marketplace-auth-token";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() =>
    window.sessionStorage.getItem(tokenStorageKey)
  );

  const login = async ({ username, password }) => {
    const response = await fetch("https://fakestoreapi.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    if (!response.ok) {
      throw new Error("Username atau password tidak valid.");
    }

    const data = await response.json();
    if (
      data === null ||
      typeof data !== "object" ||
      Array.isArray(data) ||
      typeof data.token !== "string" ||
      data.token.length === 0
    ) {
      throw new Error("Respons login tidak berisi token yang valid.");
    }

    window.sessionStorage.setItem(tokenStorageKey, data.token);
    setToken(data.token);
  };

  const logout = () => {
    window.sessionStorage.removeItem(tokenStorageKey);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
