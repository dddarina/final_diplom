// src/pages/Payment/Payment.jsx
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    passengersData = [],
    totalPrice = 0,
    selectedSeats = [],
    passengers = { adults: 0, children: 0, infants: 0 },
    departureInfo,
    arrivalInfo
  } = location.state || {};

  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash'); // 'cash' или 'online'

  const formatDateTime = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp * 1000);
    return date.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Здесь будет отправка заказа на сервер
    console.log('Отправка заказа:', {
      phone,
      email,
      paymentMethod,
      passengersData,
      selectedSeats,
      totalPrice
    });
    // После успешной оплаты переход на страницу успеха (заглушка)
    alert('Заказ оформлен!');
    navigate('/order-success'); // или куда-то ещё
  };

  return (
    <div className="payment">
      <div className="payment-container">
        {/* Левая колонка — детали поездки и пассажиры */}
        <div className="trip-details">
          <h3>Детали поездки</h3>

          {departureInfo && (
            <div className="direction-detail">
              <h4>Туда</h4>
              <p>Поезд № {departureInfo.train?.name || 'Неизвестно'}</p>
              <p>{departureInfo.from?.city?.name} → {departureInfo.to?.city?.name}</p>
              <p>Отправление: {formatDateTime(departureInfo.from?.datetime)}</p>
              <p>Вокзал: {departureInfo.from?.railway_station_name}</p>
              <p>Прибытие: {formatDateTime(departureInfo.to?.datetime)}</p>
              <p>Вокзал: {departureInfo.to?.railway_station_name}</p>
            </div>
          )}

          {arrivalInfo && (
            <div className="direction-detail">
              <h4>Обратно</h4>
              <p>Поезд № {arrivalInfo.train?.name || 'Неизвестно'}</p>
              <p>{arrivalInfo.from?.city?.name} → {arrivalInfo.to?.city?.name}</p>
              <p>Отправление: {formatDateTime(arrivalInfo.from?.datetime)}</p>
              <p>Вокзал: {arrivalInfo.from?.railway_station_name}</p>
              <p>Прибытие: {formatDateTime(arrivalInfo.to?.datetime)}</p>
              <p>Вокзал: {arrivalInfo.to?.railway_station_name}</p>
            </div>
          )}

          <div className="passengers-list">
            <h4>Пассажиры</h4>
            {passengersData.map((p, idx) => (
              <div key={p.id} className="passenger-summary-item">
                <span>{idx + 1}. {p.lastName} {p.firstName} {p.patronymic}</span>
                <span>
                  {p.type === 'adult' ? 'Взрослый' : p.type === 'child' ? 'Ребенок' : 'Ребенок без места'}
                </span>
              </div>
            ))}
          </div>

          <div className="payment-summary">
            <div className="summary-row">
              <span>Взрослые × {passengers.adults}</span>
              <span>{passengers.adults * (selectedSeats[0]?.price || 0)} ₽</span>
            </div>
            {passengers.children > 0 && (
              <div className="summary-row">
                <span>Дети × {passengers.children}</span>
                <span>{passengers.children * (selectedSeats[passengers.adults]?.price || 0)} ₽</span>
              </div>
            )}
            {passengers.infants > 0 && (
              <div className="summary-row">
                <span>Дети без места × {passengers.infants}</span>
                <span>0 ₽</span>
              </div>
            )}
            <div className="summary-row total">
              <span>Итого</span>
              <span>{totalPrice} ₽</span>
            </div>
          </div>
        </div>

        {/* Правая колонка — форма оплаты */}
        <div className="payment-form">
          <h2>Оплата</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label>Телефон</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 (___) ___-__-__"
                required
              />
            </div>
            <div className="form-row">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@mail.ru"
                required
              />
            </div>
            <div className="form-row">
              <label>Способ оплаты</label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={paymentMethod === 'cash'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Наличными
                </label>
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={paymentMethod === 'online'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Онлайн
                </label>
              </div>
            </div>
            <button type="submit" className="submit-button">
              Подтвердить заказ
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Payment;