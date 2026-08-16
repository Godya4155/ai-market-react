import { useNavigate } from "react-router-dom";
import styles from "./CatalogPage.module.css";
import { useEffect, useState } from "react";
import { getProducts } from "../../api/productsApi";

function CatalogPage() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] =
    useState("Все");

  const categories = [
    "Все",
    ...new Set(
      products.map(
        (product) => product.category
      )
    )
  ];

  const filtered =
    selectedCategory === "Все"
      ? products
      : products.filter(
          (product) =>
            product.category === selectedCategory
        );

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  function addToCart(product) {
    if (!localStorage.getItem("user")) {
      alert("Сначала войдите в аккаунт");
      navigate("/login");
      return;
    }

    const defaultPlan = product.colors?.[0];

    const cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const cartId =
      `${product.id}-${defaultPlan?.name || "default"}`;

    const found = cart.find(
      (item) => item.cartId === cartId
    );

    if (found) {
      found.count += 1;
    } else {
      cart.push({
        ...product,
        cartId,
        selectedColor:
          defaultPlan?.name || "Базовый",
        image:
          defaultPlan?.images?.[0] ||
          product.image,
        price:
          defaultPlan?.price ??
          product.price,
        count: 1
      });
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    window.dispatchEvent(
      new Event("cartUpdated")
    );

    alert(
      "Подписка добавлена в корзину"
    );
  }

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>
            Магазин нейросетей
          </span>

          <h1>
            Найди свой идеальный{" "}
            <em>AI-инструмент</em>
          </h1>

          <p>
            Подписки на популярные нейросети
            для учёбы, кода, дизайна и работы —
            в одном месте.
          </p>

          <button
            onClick={() =>
              document
                .getElementById("catalog")
                .scrollIntoView()
            }
          >
            Смотреть каталог ↓
          </button>
        </div>

        <div className={styles.heroCard}>
          <span>AI PICK</span>
          <strong>8</strong>
          <p>
            сервисов для прокачки твоих
            проектов
          </p>
        </div>
      </section>

      <section
        id="catalog"
        className={styles.catalogHead}
      >
        <div>
          <span className={styles.eyebrow}>
            Выбирай по задаче
          </span>

          <h2>Каталог подписок</h2>
        </div>

        <p>{filtered.length} вариантов</p>
      </section>

      <div className={styles.content}>
        <aside className={styles.sidebar}>
          <h3>Категории</h3>

          {categories.map((category) => (
            <button
              className={
                selectedCategory === category
                  ? styles.activeCategory
                  : ""
              }
              key={category}
              onClick={() =>
                setSelectedCategory(category)
              }
            >
              {category}
            </button>
          ))}
        </aside>

        <div className={styles.products}>
          {filtered.map(
            (product, index) => (
              <article
                className={styles.card}
                style={{
                  animationDelay:
                    `${index * 0.06}s`
                }}
                key={product.id}
                onClick={() =>
                  navigate(
                    `/product/${product.id}`
                  )
                }
              >
                <div
                  className={
                    styles.imageWrap
                  }
                >
                  <img
                    src={product.image}
                    alt={product.title}
                  />

                  <span
                    className={styles.badge}
                  >
                    {product.badge}
                  </span>
                </div>

                <div
                  className={styles.cardBody}
                >
                  <div
                    className={styles.meta}
                  >
                    <span>
                      {product.brand}
                    </span>

                    <span>
                      {product.category}
                    </span>
                  </div>

                  <h3>{product.title}</h3>

                  <p
                    className={
                      styles.description
                    }
                  >
                    {product.description}
                  </p>

                  <div
                    className={styles.plans}
                  >
                    {product.colors?.map(
                      (plan) => (
                        <span
                          key={plan.name}
                        >
                          {plan.name}
                        </span>
                      )
                    )}
                  </div>

                  <div
                    className={
                      styles.cardBottom
                    }
                  >
                    <p>
                      <small>от</small>

                      {(
                        product.colors?.[0]
                          ?.price ??
                        product.price
                      ).toLocaleString(
                        "ru-RU"
                      )}{" "}
                      ₽

                      <small>/ мес</small>
                    </p>

                    <button
                      onClick={(event) => {
                        event.stopPropagation();
                        addToCart(product);
                      }}
                    >
                      В корзину
                    </button>
                  </div>
                </div>
              </article>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default CatalogPage;