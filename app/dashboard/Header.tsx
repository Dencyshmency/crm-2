"use client";

import { useAuth } from "@/components/contexts/AuthContext";
import Image from "next/image";
import { useState } from "react";
import { HiUserGroup } from "react-icons/hi";
import { IoIosStar } from "react-icons/io";
import { FaMoneyCheck } from "react-icons/fa6";
import { SiGooglemarketingplatform } from "react-icons/si";
import { GiBugleCall } from "react-icons/gi";
import { RiLogoutBoxLine } from "react-icons/ri";
import { IoMdSettings } from "react-icons/io";

import logo from "@/public/logo.svg";

export default function Header() {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="dashboard-header">
      <div className="logo">
        <Image src={logo} alt="Описание изображения" width={120} priority />
      </div>
      <div className="dashboard-nav-wrapper">
        <ul className="dashboard-nav-items">
          <li>
            <IoIosStar />
            <p>Менеджеры</p>
          </li>
          <li>
            <HiUserGroup />
            <p>Сотрудники</p>
          </li>
          <li>
            <FaMoneyCheck />
            <p>Финансы</p>
          </li>
          <li>
            <SiGooglemarketingplatform />
            <p>Маркетинг</p>
          </li>
          <li>
            <GiBugleCall />
            <p>Call-центер</p>
          </li>
        </ul>
      </div>
      <div className="user-info-header">
        <button>
          <p>Настройки</p>
          <IoMdSettings />
        </button>
        <button onClick={logout} className="logout-btn">
          <p>Выйти</p>
          <RiLogoutBoxLine />
        </button>
      </div>
    </header>
  );
}
