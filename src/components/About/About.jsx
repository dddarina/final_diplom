import React from 'react';
import styles from './About.module.scss';

const About = () => {
    return (
        <section className={styles.about} id="about">
            <div className={styles.aboutContainer}>
                <h2 className={styles.title}>О нас</h2>
                <div className={styles.block}>
                    <p className={styles.paragraph}>
                        Мы рады видеть вас! Мы работаем для Вас с 2003 года. 14 лет мы наблюдаем, как с каждым днем
                        все больше людей заказывают жд билеты через интернет.
                    </p>
                    <p className={styles.paragraph}>
                        Сегодня можно заказать железнодорожные билеты онлайн всего в 2 клика, но стоит ли это делать?
                        Мы расскажем о преимуществах заказа через интернет.
                    </p>
                    <p className={styles.paragraph}>
                        <strong>Покупать жд билеты дешево можно за 90 суток до отправления поезда. <br />
                        Благодаря динамическому ценообразованию цена на билеты в это время самая низкая.</strong>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;