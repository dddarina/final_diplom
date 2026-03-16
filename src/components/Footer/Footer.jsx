import React from 'react';
import styles from './Footer.module.scss';
import iconPhone from '../../assets/phone.svg';
import iconEmail from '../../assets/mail.svg';
import iconChat from '../../assets/tickets.svg';
import iconLocation from '../../assets/location-icon.svg';
import iconYouTube from '../../assets/youtube.svg';
import iconInstagram from '../../assets/insta.svg';
import iconGoogle from '../../assets/google.svg';
import iconFacebook from '../../assets/facebook.svg';
import iconTwitter from '../../assets/twitter.svg';
import arrowUpIcon from '../../assets/arrow-up.svg';

const Footer = () => {
    const scrollToTop = (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.footerColumns}>
                    <div className={styles.footerColumn}>
                        <h4>Свяжитесь с нами</h4>
                        <ul className={styles.contactList}>
                            <li>
                                <span className={styles.contactIcon}>
                                    <img src={iconPhone} alt="Телефон" />
                                </span>
                                8 (800) 000 00 00
                            </li>
                            <li>
                                <span className={styles.contactIcon}>
                                    <img src={iconEmail} alt="Email" />
                                </span>
                                inbox@mail.ru
                            </li>
                            <li>
                                <span className={styles.contactIcon}>
                                    <img src={iconChat} alt="Чат" />
                                </span>
                                tu.train.tickets
                            </li>
                            <li>
                                <span className={styles.contactIcon}>
                                    <img src={iconLocation} alt="Адрес" />
                                </span>
                                г. Москва, ул. Московская, 27-35, 555 555
                            </li>
                        </ul>
                    </div>

                    <div className={styles.footerColumn}>
                        <h4>Подписка</h4>
                        <form className={styles.subscribeForm}>
                            <p>Будьте в курсе событий</p>
                            <div className={styles.formRow}>
                                <input type="email" placeholder=" email" />
                                <button type="submit">Отправить</button>
                            </div>
                        </form>

                        <h4>Подписывайтесь на нас</h4>
                        <ul className={styles.socialList}>
                            <li>
                                <a href="#">
                                    <span className={styles.socialIcon}>
                                        <img src={iconYouTube} alt="YouTube" />
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <span className={styles.socialIcon}>
                                        <img src={iconInstagram} alt="Instagram" />
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <span className={styles.socialIcon}>
                                        <img src={iconGoogle} alt="Google" />
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <span className={styles.socialIcon}>
                                        <img src={iconFacebook} alt="Facebook" />
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <span className={styles.socialIcon}>
                                        <img src={iconTwitter} alt="Twitter" />
                                    </span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className={styles.footerBottom}>
                <div className={styles.container}>
                    <div className={styles.footerLogo}>Лого</div>
                    <div className={styles.footerUp}>
                        <a href="#" className={styles.goUp} onClick={scrollToTop}>
                            <img src={arrowUpIcon} alt="Наверх" />
                        </a>
                    </div>
                    <div className={styles.footerCopyright}>2018 WEB</div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;