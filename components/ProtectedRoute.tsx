// components/ProtectedRoute.tsx
"use client";

import { useAuth } from "@/components/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loader">Загрузка...</div>
      </div>
    );
  }

  return user ? <>{children}</> : null;
}
