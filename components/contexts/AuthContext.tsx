// contexts/AuthContext.tsx
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";

interface User {
  login: string;
  // добавьте другие поля пользователя при необходимости
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (login: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Проверка авторизации при загрузке
  useEffect(() => {
    const checkAuth = () => {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (login: string, password: string) => {
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        // Тестовые учетные данные
        const testUsers = [
          { login: "admin", password: "admin123" },
          { login: "user", password: "user123" },
          { login: "test", password: "test123" },
        ];

        const validUser = testUsers.find(
          (user) => user.login === login && user.password === password,
        );

        if (validUser) {
          const userData = { login: validUser.login };
          localStorage.setItem("user", JSON.stringify(userData));
          setUser(userData);
          resolve();
        } else {
          reject(new Error("Неверный логин или пароль"));
        }
      }, 1000);
    });
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    router.push("/");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
