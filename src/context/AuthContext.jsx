import { useState } from "react";
import { AuthContext } from "./auth-context";
import { adminUsernames } from "@/data/roles";

const storageKey = "marketplace-auth";

function readSession() {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(storageKey));
    if (
      typeof saved?.token === "string" &&
      typeof saved?.username === "string"
    ) {
      return saved;
    }
  } catch {
    // Invalid session so the user is logged out.
  }
  return null;
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);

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

    const newSession = { token: newToken, username };
    window.sessionStorage.setItem(storageKey, JSON.stringify(newSession));
    setSession(newSession);
  };

  const logout = () => {
    window.sessionStorage.removeItem(storageKey);
    setSession(null);
  };

  const value = {
    token: session?.token ?? null,
    username: session?.username ?? null,
    isAdmin: adminUsernames.includes(session?.username),
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
