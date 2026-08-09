import { useNavigate } from "react-router-dom";
import { useState } from "react";
import styles from "./CartPage.module.css";
function CartPage(){
 const navigate=useNavigate();const[cart,setCart]=useState(JSON.parse(localStorage.getItem("cart"))||[]);
 const save=(items)=>{setCart(items);localStorage.setItem("cart",JSON.stringify(items));window.dispatchEvent(new Event("cartUpdated"))};
 const removeFromCart=(cartId)=>save(cart.filter(item=>(item.cartId||item.id)!==cartId));
 const clearCart=()=>{setCart([]);localStorage.removeItem("cart");window.dispatchEvent(new Event("cartUpdated"))};
 const change=(cartId,d)=>save(cart.map(item=>(item.cartId||item.id)===cartId?{...item,count:item.count+d}:item).filter(item=>item.count>0));
 const totalPrice=cart.reduce((sum,item)=>sum+item.price*item.count,0);
 return <div className={styles.container}><div className={styles.head}><div><span>ТВОЙ ЗАКАЗ</span><h1>Корзина</h1></div><button onClick={()=>navigate("/catalog")}>← В каталог</button></div>{cart.length===0?<div className={styles.empty}><b>Корзина пока пустая</b><p>Добавь нейросеть, которая поможет сделать следующий проект круче.</p><button onClick={()=>navigate('/catalog')}>Выбрать подписку</button></div>:<div className={styles.layout}><div className={styles.items}>{cart.map(item=>{const key=item.cartId||item.id;return <article className={styles.item} key={key}><img src={item.image} alt={item.title}/><div className={styles.itemInfo}><span>{item.selectedColor}</span><h3>{item.title}</h3><p>{item.price.toLocaleString('ru-RU')} ₽ / мес</p><div className={styles.counter}><button onClick={()=>change(key,-1)}>−</button><b>{item.count}</b><button onClick={()=>change(key,1)}>+</button></div></div><button className={styles.remove} onClick={()=>removeFromCart(key)}>Удалить</button></article>})}</div><aside className={styles.summary}><span>Итого</span><strong>{totalPrice.toLocaleString('ru-RU')} ₽</strong><p>Цифровые товары придут на почту после оплаты.</p><button>Перейти к оплате</button><button className={styles.clear} onClick={clearCart}>Очистить корзину</button></aside></div>}</div>
}export default CartPage;
