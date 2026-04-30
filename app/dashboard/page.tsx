// app/dashboard/page.tsx
"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuth } from "@/components/contexts/AuthContext";
import Header from "./Header";
import Footer from "./Footer";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <div className="dashboard-page">
        <Header />

        <main className="dashboard-main">
          <div className="dashboard-container">
            <div className="welcome-section">
              <h1>Добро пожаловать, {user?.login}!</h1>
              <p>Рады видеть вас в личном кабинете</p>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  );
}
