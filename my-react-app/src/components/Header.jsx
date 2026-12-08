import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import styles from "./Header.module.css";

function Header() {
  const { state, dispatch } = useContext(ThemeContext);

  return (
    <header className={styles.navbar}>
      <nav className={styles.links}>
        <Link className={styles.link} to="/#home">Home</Link>
        <Link className={styles.link} to="/#about">About</Link>
        <Link className={styles.link} to="/#gallery">Gallery</Link>
        <Link className={styles.link} to="/#guestbook">Guestbook</Link>
        <NavLink className={styles.link} to="/credits">Credits</NavLink>
        <button
          type="button"
          className="theme-toggle"
          onClick={() => dispatch({ type: "TOGGLE_THEME" })}
          aria-label="Toggle night and day theme"
        >
          {state.mode === "night" ? "Day" : "Night"}
        </button>
      </nav>
    </header>
  );
}

export default Header;
