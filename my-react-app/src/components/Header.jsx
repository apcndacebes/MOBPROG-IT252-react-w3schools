import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.navbar}>
      <span className={styles.brand}>NETHANIEL ACEBES</span>
      <nav className={styles.links}>
        <a className={styles.link} href="#home">Home</a>
        <a className={styles.link} href="#about">About</a>
        <a className={styles.link} href="#gallery">Gallery</a>
        <a className={styles.link} href="#guestbook">Guestbook</a>
      </nav>
    </header>
  );
}

export default Header;
