import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUsers } from "../../api/usersApi";
import styles from "./LoginPage.module.css";

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(event) {
    event.preventDefault();

    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      alert("Заполните почту и пароль");
      return;
    }

    const users = await getUsers();
    const foundUser = users.find(
      (user) => user.email === cleanEmail && user.password === cleanPassword
    );

    if (!foundUser) {
      alert("Неверная почта или пароль");
      return;
    }

    localStorage.setItem("user", JSON.stringify(foundUser));
    alert("Вход выполнен");
    navigate("/catalog");
  }

  return (
    <div className={styles.container}>
      <h1>Авторизация</h1>

      <form className={styles.form} onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Введите почту"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <input
          type="password"
          placeholder="Введите пароль"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button type="submit">Войти</button>
      </form>

      <p className={styles.registerText}>
        Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
      </p>
    </div>
  );
}

export default LoginPage;
