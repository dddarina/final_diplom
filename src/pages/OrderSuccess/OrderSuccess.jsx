import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import styles from './OrderSuccess.module.scss';
import success1Icon from '../../assets/success1.svg';
import success2Icon from '../../assets/success2.svg';
import success3Icon from '../../assets/success3.svg';
import successDecor from '../../assets/decor.png';
import starEmpty from '../../assets/white-star.svg'; 
import starFilled from '../../assets/white-star.png'; 

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const {
    orderNumber = 'НЕИЗВЕСТНО',
    totalPrice = 0,
    passengerLastName = '',
    passengerFirstName = '',
    passengerName: passengerNameRaw = '',
  } = location.state || {};

  let passengerName = passengerNameRaw;
  if (!passengerName && (passengerLastName || passengerFirstName)) {
    passengerName = `${passengerLastName} ${passengerFirstName}`.trim();
  }
  if (!passengerName) passengerName = 'Уважаемый пассажир';

  return (
    <div className={styles['order-success-page']}>
      <img src={successDecor} alt="" className={styles.decorImage} />
      <Header />
      <div className={styles['success-content']}>
        <h1 className={styles.title}>Благодарим вас за заказ!</h1>
        <div className={styles['success-container']}>
          <div className={styles['order-details']}>
            <p>№Заказа {orderNumber}</p>
            <p className={styles['order-price']}>
              сумма <strong>{totalPrice.toLocaleString()}</strong>₽
            </p>
          </div>

          <div className={styles['info-icons']}>
            <div className={styles['icon-item']}>
              <img src={success3Icon} alt="Пассажир" className={styles['passenger-icon']} />
              <p>билеты будут отправлены на ваш <strong>e-mail</strong></p>
            </div>
            <div className={styles['icon-item']}>
              <img src={success1Icon} alt="Пассажир" className={styles['passenger-icon']} />
              <p><strong>распечатайте</strong> и сохраняйте билеты до даты поездки</p>
            </div>
            <div className={styles['icon-item']}>
              <img src={success2Icon} alt="Пассажир" className={styles['passenger-icon']} />
              <p><strong>предьявите</strong> распечатанные билеты при посадке</p>
            </div>
          </div>

          <div className={styles['passenger-thanks']}>
            <p className={styles['thanks-title']}>{passengerName}!</p>
            <div className={styles['passenger-text']}>
              <p>Ваш заказ успешно оформлен.</p>
              <p>В ближайшее время с вами свяжется наш оператор для подтверждения.</p>
              <p className={styles['thanks']}>
                Благодарим Вас за оказанное доверие и желаем приятного путешествия!
              </p>
            </div>
          </div>

          <div className={styles['rating-section']}>
            <div className={styles['rating-block']}>
              <p>Оценить сервис</p>
              <div className={styles.stars}>
                {[1, 2, 3, 4, 5].map(star => (
                  <img
                    key={star}
                    src={(hoverRating || rating) >= star ? starFilled : starEmpty}
                    alt=""
                    className={styles.star}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                  />
                ))}
              </div>
            </div>
            <button className={styles['back-home-btn']} onClick={() => navigate('/')}>
              Вернуться на главную
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;