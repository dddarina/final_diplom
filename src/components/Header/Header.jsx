import { useLocation, Link } from 'react-router-dom';
import styles from './Header.module.scss';

const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const getLinkTo = (hash) => {
    return isHome ? hash : `/${hash}`;
  };

  return (
    <header className={styles.header}>
      <div className={styles.logoBlock}>
        <div className={styles.logoContainer}>
          <Link to="/" className={styles.logo}>
            Лого
          </Link>
        </div>
      </div>
      <nav className={styles.navBlock}>
        <div className={styles.navContainer}>
          <Link to={getLinkTo('#about')} className={styles.navLink}>О нас</Link>
          <Link to={getLinkTo('#how-it-works')} className={styles.navLink}>Как это работает</Link>
          <Link to={getLinkTo('#reviews')} className={styles.navLink}>Отзывы</Link>
          <Link to={getLinkTo('#footer')} className={styles.navLink}>Контакты</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;