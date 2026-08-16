import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../../api/productsApi";
import styles from "./Product.module.css";

function ProductPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [activeImages, setActiveImages] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    async function loadProduct() {
      const data = await getProductById(id);

      const defaultPlan = data.colors?.[0];

      setProduct(data);
      setSelectedPlan(defaultPlan);
      setActiveImages(defaultPlan?.images || [data.image]);
      setActiveImage(defaultPlan?.images?.[0] || data.image);
    }

    loadProduct();
  }, [id]);

  function choosePlan(plan) {
    setSelectedPlan(plan);
    setActiveImages(plan.images);
    setActiveImage(plan.images[0]);
  }

  function addToCart() {
    const user = localStorage.getItem("user");

    if (!user) {
      alert("Чтобы добавить товар в корзину, нужно войти");
      navigate("/login");
      return;
    }

    const cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const cartProductId =
      `${product.id}-${selectedPlan?.name || "Базовый"}`;

    const foundProduct = cart.find(
      (item) => item.cartId === cartProductId
    );

    if (foundProduct) {
      foundProduct.count += 1;
    } else {
      cart.push({
        ...product,
        cartId: cartProductId,
        image: activeImage,
        selectedColor: selectedPlan?.name || "Базовый",
        price: selectedPlan?.price ?? product.price,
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

    alert("Подписка добавлена в корзину");
  }

  if (!product) {
    return <p>Загрузка...</p>;
  }

  return (
    <div className={styles.container}>
      <button
        className={styles.backButton}
        onClick={() => navigate("/catalog")}
      >
        ← Назад в каталог
      </button>

      <h1 className={styles.title}>
        {product.title}
      </h1>

      <div className={styles.product}>
        <div className={styles.left}>
          <img
            className={styles.mainImage}
            src={activeImage}
            alt={product.title}
          />

          <div className={styles.thumbs}>
            {activeImages.map((image) => (
              <button
                key={image}
                className={`${styles.thumb} ${
                  activeImage === image
                    ? styles.activeThumb
                    : ""
                }`}
                onClick={() =>
                  setActiveImage(image)
                }
              >
                <img
                  src={image}
                  alt={product.title}
                />
              </button>
            ))}
          </div>
        </div>

        <div className={styles.right}>
          <p className={styles.description}>
            {product.description}
          </p>

          <p className={styles.price}>
            {(
              selectedPlan?.price ??
              product.price
            ).toLocaleString("ru-RU")}{" "}
            ₽ / мес
          </p>

          <p className={styles.stock}>
            Доступно активаций: {product.stock}
          </p>

          <button
            className={styles.add}
            onClick={addToCart}
          >
            ДОБАВИТЬ ПОДПИСКУ
          </button>

          <div className={styles.planBlock}>
            <h3>Выберите тариф</h3>

            <div className={styles.colors}>
              {product.colors?.map((plan) => (
                <button
                  key={plan.name}
                  title={plan.name}
                  className={`${styles.color} ${
                    selectedPlan?.name === plan.name
                      ? styles.activeColor
                      : ""
                  }`}
                  style={{
                    backgroundColor: plan.value
                  }}
                  onClick={() =>
                    choosePlan(plan)
                  }
                >
                  <span>{plan.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.info}>
            <h2>Возможности</h2>

            <p>
              {product.characteristics}
            </p>

            <p>
              Мгновенная доставка цифрового ключа
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;