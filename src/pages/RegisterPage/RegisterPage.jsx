import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUsers, registerUser } from "../../api/usersApi";
import styles from "./RegisterPage.module.css";

function RegisterPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister(event) {
    event.preventDefault();

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    if (!cleanName || !cleanEmail || !cleanPassword) {
      alert("Заполните все поля");
      return;
    }

    const users = await getUsers();
    const foundUser = users.find((user) => user.email === cleanEmail);

    if (foundUser) {
      alert("Эта почта уже используется");
      return;
    }

    const newUser = {
      name: cleanName,
      email: cleanEmail,
      password: cleanPassword,
    };

    await registerUser(newUser);
    alert("Регистрация прошла успешно");
    navigate("/login");
  }

  return (
    <div className={styles.container}>
      <h1>Регистрация</h1>

      <form className={styles.form} onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Введите имя"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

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

        <button type="submit">Зарегистрироваться</button>
      </form>

      <p className={styles.loginText}>
        Уже есть аккаунт? <Link to="/login">Войти</Link>
      </p>
    </div>
  );
}

export default RegisterPage;
