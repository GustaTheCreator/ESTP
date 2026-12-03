import React, { createContext, useEffect, useState } from 'react';
import { apiFetch } from '../api';

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    let active = true;
    apiFetch('/api/session/')
      .then((response) => response.ok ? response.json() : null)
      .then((session) => { if (active) setUser(session); })
      .catch(() => { if (active) setUser(null); });
    return () => { active = false; };
  }, []);

  return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>;
}
