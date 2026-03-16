import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaPrint, FaTicketAlt } from 'react-icons/fa';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderNumber, totalPrice, passengerName } = location.state || {
    orderNumber: 'НЕИЗВЕСТНО',
    totalPrice: 0,
    passengerName: 'Уважаемый пассажир'
  };
// чисто страница как заглушка
  return (
    <div className="order-success">
      <div className="success-container">
        <h1>Благодарим вас за заказ!</h1>
        <div className="order-details">
          <p>Номер заказа: <strong>{orderNumber}</strong></p>
          <p>Сумма заказа: <strong>{totalPrice} ₽</strong></p>
        </div>

        <div className="info-icons">
          <div className="icon-item">
            <FaEnvelope className="icon" />
            <p>Билеты будут отправлены на ваш e-mail</p>
          </div>
          <div className="icon-item">
            <FaPrint className="icon" />
            <p>Распечатайте и сохраняйте билеты до даты поездки</p>
          </div>
          <div className="icon-item">
            <FaTicketAlt className="icon" />
            <p>Предъявите распечатанные билеты при посадке</p>
          </div>
        </div>

        <div className="passenger-thanks">
          <p>{passengerName}, спасибо, что выбрали нас!</p>
        </div>

        <div className="rating-section">
          <p>Оцените сервис:</p>
          <div className="stars">
            {[1, 2, 3, 4, 5].map(star => (
              <span key={star} className="star">★</span>
            ))}
          </div>
        </div>

        <button className="back-home-btn" onClick={() => navigate('/')}>
          Вернуться на главную
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;