import React from 'react';
import styles from './Header.module.scss';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logoBlock}>
        <div className={styles.logoContainer}>
          <span className={styles.logo}>Лого</span>
        </div>
      </div>
      <nav className={styles.navBlock}>
        <div className={styles.navContainer}>
          <a href="#about" className={styles.navLink}>О нас</a>
          <a href="#how-it-works" className={styles.navLink}>Как это работает</a>
          <a href="#reviews" className={styles.navLink}>Отзывы</a>
          <a href="#footer" className={styles.navLink}>Контакты</a>
        </div>
      </nav>
    </header>
  );
};

export default Header;