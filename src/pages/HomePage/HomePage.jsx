import { Link } from "react-router-dom";
import styles from "./HomePage.module.css";

function HomePage() {
  return (
    <section className={styles.home}>
      <div className={styles.content}>
        <span className={styles.badge}>AI MARKET</span>
        <h1>Все нужные нейросети в одном месте</h1>
        <p>
          Здесь можно выбрать подписку на популярные AI-сервисы для учебы,
          работы, программирования, создания изображений и повседневных задач.
        </p>

        <div className={styles.actions}>
          <Link className={styles.primaryButton} to="/catalog">
            Перейти в каталог
          </Link>
          <Link className={styles.secondaryButton} to="/register">
            Создать аккаунт
          </Link>
        </div>

        <div className={styles.features}>
          <article>
            <strong>8+</strong>
            <span>AI-сервисов</span>
          </article>
          <article>
            <strong>Разные тарифы</strong>
            <span>от базовых до максимальных</span>
          </article>
          <article>
            <strong>Быстрый выбор</strong>
            <span>без лишней сложности</span>
          </article>
        </div>
      </div>
    </section>
  );
}

export default HomePage;
