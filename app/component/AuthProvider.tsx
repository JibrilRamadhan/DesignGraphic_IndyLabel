"use client";

import { useAuthStore } from "../store/useAuthStore";
import { useEffect } from "react";

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const { fetchUser, token } = useAuthStore();

  useEffect(() => {
    if (token) {
      fetchUser();
    }
  }, [fetchUser, token]);

  return <>{children}</>;
}