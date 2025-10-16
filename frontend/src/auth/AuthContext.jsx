import React, { createContext, useContext, useEffect, useState } from "react";

const Ctx = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("wms_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("wms_token"));

  useEffect(() => {
    if (user) localStorage.setItem("wms_user", JSON.stringify(user));
    else localStorage.removeItem("wms_user");
  }, [user]);
  useEffect(() => {
    if (token) localStorage.setItem("wms_token", token);
    else localStorage.removeItem("wms_token");
  }, [token]);

  const login = (user, token) => { setUser(user); setToken(token); };
  const logout = () => { setUser(null); setToken(null); };

  return <Ctx.Provider value={{ user, token, login, logout }}>{children}</Ctx.Provider>;
}
export const useAuth = () => useContext(Ctx);
