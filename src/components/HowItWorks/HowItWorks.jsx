import React from 'react';
import styles from './HowItWorks.module.scss';
import searchIcon from '../../assets/search.svg';
import trainIcon from '../../assets/payment.svg';
import paymentIcon from '../../assets/train.svg';

const HowItWorks = () => {
  const steps = [
    {
      icon: searchIcon,
      title: 'Удобный заказ на сайте'
    },
    {
      icon: trainIcon,
      title: 'Нет необходимости ехать в офис'
    },
    {
      icon: paymentIcon,
      title: 'Огромный выбор направлений'
    },
  ];

  return (
    <section className={styles.howItWorks} id="how-it-works">
      <div className={styles.workContainer}>
        <div className={styles.header}>
          <h2 className={styles.title}>Как это работает</h2>
          <div className={styles.buttonWrapper}>
            <button className={styles.btn}>Узнать больше</button>
          </div>
        </div>
        <div className={styles.steps}>
          {steps.map((step, index) => (
            <div key={index} className={styles.step}>
              <div className={styles.stepIcon}>
                <img src={step.icon} alt={step.title} />
              </div>
              <h3>{step.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;