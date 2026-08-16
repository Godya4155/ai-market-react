import { useNavigate } from "react-router-dom";
import { useState } from "react";
import styles from "./CartPage.module.css";

function CartPage() {
  const navigate = useNavigate();

  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const [isPaymentOpen, setIsPaymentOpen] =
    useState(false);

  const [isSuccess, setIsSuccess] =
    useState(false);

  const [cardNumber, setCardNumber] =
    useState("");

  const [expiry, setExpiry] =
    useState("");

  const [cvv, setCvv] =
    useState("");

  function save(items) {
    setCart(items);

    localStorage.setItem(
      "cart",
      JSON.stringify(items)
    );

    window.dispatchEvent(
      new Event("cartUpdated")
    );
  }

  function removeFromCart(cartId) {
    save(
      cart.filter(
        (item) =>
          (item.cartId || item.id) !==
          cartId
      )
    );
  }

  function clearCart() {
    setCart([]);

    localStorage.removeItem("cart");

    window.dispatchEvent(
      new Event("cartUpdated")
    );
  }

  function change(cartId, difference) {
    save(
      cart
        .map((item) =>
          (item.cartId || item.id) ===
          cartId
            ? {
                ...item,
                count:
                  item.count +
                  difference
              }
            : item
        )
        .filter(
          (item) => item.count > 0
        )
    );
  }

  const totalPrice = cart.reduce(
    (sum, item) =>
      sum + item.price * item.count,
    0
  );

  function formatCardNumber(value) {
    const numbers = value
      .replace(/\D/g, "")
      .slice(0, 16);

    return numbers
      .replace(/(.{4})/g, "$1 ")
      .trim();
  }

  function formatExpiry(value) {
    const numbers = value
      .replace(/\D/g, "")
      .slice(0, 4);

    if (numbers.length <= 2) {
      return numbers;
    }

    return (
      numbers.slice(0, 2) +
      "/" +
      numbers.slice(2)
    );
  }

  function handlePayment(event) {
    event.preventDefault();

    const cleanCardNumber =
      cardNumber.replace(/\s/g, "");

    const cleanExpiry =
      expiry.trim();

    const cleanCvv =
      cvv.trim();

    if (
      !cleanCardNumber ||
      !cleanExpiry ||
      !cleanCvv
    ) {
      alert(
        "Пожалуйста, заполните все поля"
      );
      return;
    }

    if (
      !/^\d{16}$/.test(
        cleanCardNumber
      )
    ) {
      alert(
        "Номер карты должен содержать 16 цифр"
      );
      return;
    }

    if (
      !/^\d{2}\/\d{2}$/.test(
        cleanExpiry
      )
    ) {
      alert(
        "Введите срок действия в формате ММ/ГГ"
      );
      return;
    }

    const month = Number(
      cleanExpiry.split("/")[0]
    );

    if (
      month < 1 ||
      month > 12
    ) {
      alert(
        "Введите правильный месяц"
      );
      return;
    }

    if (
      !/^\d{3}$/.test(cleanCvv)
    ) {
      alert(
        "CVV должен содержать 3 цифры"
      );
      return;
    }

    setIsSuccess(true);

    setCart([]);

    localStorage.removeItem("cart");

    window.dispatchEvent(
      new Event("cartUpdated")
    );
  }

  function closePayment() {
    setIsPaymentOpen(false);
    setIsSuccess(false);

    setCardNumber("");
    setExpiry("");
    setCvv("");
  }

  return (
    <div className={styles.container}>
      <div className={styles.head}>
        <div>
          <span>ТВОЙ ЗАКАЗ</span>
          <h1>Корзина</h1>
        </div>

        <button
          onClick={() =>
            navigate("/catalog")
          }
        >
          ← В каталог
        </button>
      </div>

      {cart.length === 0 &&
      !isSuccess ? (
        <div className={styles.empty}>
          <b>
            Корзина пока пустая
          </b>

          <p>
            Добавь нейросеть, которая
            поможет сделать следующий
            проект круче.
          </p>

          <button
            onClick={() =>
              navigate("/catalog")
            }
          >
            Выбрать подписку
          </button>
        </div>
      ) : (
        cart.length > 0 && (
          <div className={styles.layout}>
            <div className={styles.items}>
              {cart.map((item) => {
                const key =
                  item.cartId ||
                  item.id;

                return (
                  <article
                    className={
                      styles.item
                    }
                    key={key}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                    />

                    <div
                      className={
                        styles.itemInfo
                      }
                    >
                      <span>
                        {
                          item.selectedColor
                        }
                      </span>

                      <h3>
                        {item.title}
                      </h3>

                      <p>
                        {item.price.toLocaleString(
                          "ru-RU"
                        )}{" "}
                        ₽ / мес
                      </p>

                      <div
                        className={
                          styles.counter
                        }
                      >
                        <button
                          onClick={() =>
                            change(
                              key,
                              -1
                            )
                          }
                        >
                          −
                        </button>

                        <b>
                          {item.count}
                        </b>

                        <button
                          onClick={() =>
                            change(
                              key,
                              1
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      className={
                        styles.remove
                      }
                      onClick={() =>
                        removeFromCart(
                          key
                        )
                      }
                    >
                      Удалить
                    </button>
                  </article>
                );
              })}
            </div>

            <aside
              className={
                styles.summary
              }
            >
              <span>Итого</span>

              <strong>
                {totalPrice.toLocaleString(
                  "ru-RU"
                )}{" "}
                ₽
              </strong>

              <p>
                Цифровые товары придут
                на почту после оплаты.
              </p>

              <button
                onClick={() =>
                  setIsPaymentOpen(
                    true
                  )
                }
              >
                Перейти к оплате
              </button>

              <button
                className={
                  styles.clear
                }
                onClick={clearCart}
              >
                Очистить корзину
              </button>
            </aside>
          </div>
        )
      )}

      {isPaymentOpen && (
        <div
          className={
            styles.modalOverlay
          }
        >
          <div
            className={
              styles.paymentModal
            }
          >
            {!isSuccess ? (
              <>
                <button
                  className={
                    styles.closeButton
                  }
                  onClick={
                    closePayment
                  }
                >
                  ×
                </button>

                <span
                  className={
                    styles.paymentLabel
                  }
                >
                  ОПЛАТА
                </span>

                <h2>
                  Данные карты
                </h2>

                <p
                  className={
                    styles.paymentTotal
                  }
                >
                  К оплате:{" "}
                  <b>
                    {totalPrice.toLocaleString(
                      "ru-RU"
                    )}{" "}
                    ₽
                  </b>
                </p>

                <form
                  className={
                    styles.paymentForm
                  }
                  onSubmit={
                    handlePayment
                  }
                >
                  <label>
                    Номер карты

                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={
                        cardNumber
                      }
                      onChange={(
                        event
                      ) =>
                        setCardNumber(
                          formatCardNumber(
                            event
                              .target
                              .value
                          )
                        )
                      }
                    />
                  </label>

                  <div
                    className={
                      styles.paymentRow
                    }
                  >
                    <label>
                      Срок действия

                      <input
                        type="text"
                        placeholder="ММ/ГГ"
                        value={
                          expiry
                        }
                        onChange={(
                          event
                        ) =>
                          setExpiry(
                            formatExpiry(
                              event
                                .target
                                .value
                            )
                          )
                        }
                      />
                    </label>

                    <label>
                      CVV

                      <input
                        type="password"
                        placeholder="123"
                        maxLength={3}
                        value={cvv}
                        onChange={(
                          event
                        ) =>
                          setCvv(
                            event.target.value.replace(
                              /\D/g,
                              ""
                            )
                          )
                        }
                      />
                    </label>
                  </div>

                  <button
                    className={
                      styles.payButton
                    }
                    type="submit"
                  >
                    Оплатить
                  </button>
                </form>
              </>
            ) : (
              <div
                className={
                  styles.success
                }
              >
                <div
                  className={
                    styles.successIcon
                  }
                >
                  ✓
                </div>

                <h2>
                  Спасибо за покупку!
                </h2>

                <p>
                  Оплата успешно прошла.
                  Подписка скоро придёт
                  на вашу почту.
                </p>

                <button
                  onClick={
                    closePayment
                  }
                >
                  Готово
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;