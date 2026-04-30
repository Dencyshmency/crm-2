// components/LoginForm.tsx
"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { useAuth } from "@/components/contexts/AuthContext";
import { useRouter } from "next/navigation";

interface LoginFormValues {
  login: string;
  password: string;
}

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const { login } = useAuth();
  const router = useRouter();

  // Схема валидации
  const validationSchema = Yup.object({
    login: Yup.string()
      .required("Логин обязателен для заполнения")
      .min(3, "Логин должен содержать минимум 3 символа")
      .max(20, "Логин не может превышать 20 символов"),
    password: Yup.string()
      .required("Пароль обязателен для заполнения")
      .min(6, "Пароль должен содержать минимум 6 символов"),
  });

  // Инициализация Formik
  const formik = useFormik<LoginFormValues>({
    initialValues: {
      login: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setIsLoading(true);
      setError("");

      try {
        await login(values.login, values.password);

        // Перенаправление на страницу личного кабинета
        router.push("/dashboard");
        resetForm();
      } catch (error) {
        console.error("Ошибка входа:", error);
        setError("Неверный логин или пароль");
      } finally {
        setIsLoading(false);
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="login-form">
      <p>Добро пожаловать</p>

      {error && <div className="error-message global-error">{error}</div>}

      <form onSubmit={formik.handleSubmit} className="login-form">
        <div className="form-group">
          <label htmlFor="login">Логин</label>
          <input
            id="login"
            name="login"
            type="text"
            placeholder="Введите ваш логин"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.login}
            className={
              formik.touched.login && formik.errors.login ? "error" : ""
            }
            disabled={isLoading}
          />
          {formik.touched.login && formik.errors.login && (
            <div className="error-message">{formik.errors.login}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Пароль</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Введите ваш пароль"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
            className={
              formik.touched.password && formik.errors.password ? "error" : ""
            }
            disabled={isLoading}
          />
          {formik.touched.password && formik.errors.password && (
            <div className="error-message">{formik.errors.password}</div>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading || !formik.isValid}
          className="submit-button"
        >
          {isLoading ? "Вход..." : "Войти"}
        </button>
      </form>
    </div>
  );
};

export default Login;
