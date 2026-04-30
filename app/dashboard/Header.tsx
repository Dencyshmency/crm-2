// components/Header.tsx
"use client";

import { useAuth } from "@/components/contexts/AuthContext";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import logo from "@/public/logo.svg";

export default function Header() {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="dashboard-header">
      <div className="header-container">
        <div className="logo">
          <Image src={logo} alt="Описание изображения" width={120} priority />
        </div>
        <div className="user-info-header">
          <div className="user-avatar">
            {user?.login?.charAt(0).toUpperCase()}
          </div>
          <div className="user-details">
            <span className="user-name">{user?.login}</span>
            <button onClick={logout} className="logout-btn">
              Выйти
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
