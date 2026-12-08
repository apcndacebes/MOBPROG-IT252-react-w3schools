import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";

const navClass = ({ isActive }) =>
  isActive ? `${styles.link} ${styles.active}` : styles.link;

function Header() {
  return (
    <header className={styles.navbar}>
      <span className={styles.brand}>NETHANIEL ACEBES</span>
      <nav className={styles.links}>
        <NavLink to="/" end className={navClass}>
          Home
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
