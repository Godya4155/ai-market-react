import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import styles from "./Header.module.css";

function Header(){
  const navigate=useNavigate();
  const user=JSON.parse(localStorage.getItem("user"));
  const [cartCount,setCartCount]=useState(0);

  useEffect(()=>{
    const update=()=>{
      const cart=JSON.parse(localStorage.getItem("cart"))||[];
      setCartCount(cart.reduce((sum,item)=>sum+item.count,0));
    };
    update();
    window.addEventListener("cartUpdated",update);
    window.addEventListener("storage",update);
    return()=>{window.removeEventListener("cartUpdated",update);window.removeEventListener("storage",update)};
  },[]);

  function logout(){localStorage.removeItem("user");navigate("/login")}
  return <header className={styles.header}>
    <Link to="/catalog" className={styles.logo}><span>AI</span>Market</Link>
    <nav className={styles.nav}>
      <Link to="/catalog">Каталог</Link>
      <Link to="/cart" className={styles.cart}>Корзина <b>{cartCount}</b></Link>
      {user ? <><span className={styles.user}>Привет, {user.name}</span><button onClick={logout}>Выйти</button></> : <Link className={styles.login} to="/login">Войти</Link>}
    </nav>
  </header>
}
export default Header;
