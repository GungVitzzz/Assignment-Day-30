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
      throw new Error("Invalid username or password.");
    }

    const data = await response.json();
    const newToken = data?.token;
    if (typeof newToken !== "string" || newToken === "") {
      throw new Error("Login response does not contain a valid token.");
    }

    window.sessionStorage.setItem(tokenStorageKey, newToken);
    setToken(newToken);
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
