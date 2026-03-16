import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SearchHero from '../../components/SearchHero/SearchHero';
import ProgressSteps from '../../components/ProgressSteps/ProgressSteps';
import TripDetailsSidebar from '../PassengerInfo/TripDetailsSidebar';
import styles from './OrderPayment.module.scss';

const OrderPayment = () => {
  const location = useLocation();
  const navigate = useNavigate();

  if (!location.state) {
    navigate('/passenger-info');
    return null;
  }

  const {
    passengersData = [],
    totalPrice = 0,
    selectedSeats = [],
    departureInfo,
    arrivalInfo,
  } = location.state;

  const [contactLastName, setContactLastName] = useState('');
  const [contactFirstName, setContactFirstName] = useState('');
  const [contactPatronymic, setContactPatronymic] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('cash');
  const [error, setError] = useState('');

  const passengers = {
    adults: passengersData.filter(p => p.type === 'adult').length,
    children: passengersData.filter(p => p.type === 'child').length,
    infants: passengersData.filter(p => p.type === 'infant').length
  };

  const handleNext = () => {
    if (!contactLastName || !contactFirstName || !contactPhone) {
      setError('Заполните фамилию, имя и телефон');
      return;
    }

    navigate('/order-confirmation', {
      state: {
        passengersData,
        totalPrice,
        selectedSeats,
        departureInfo,
        arrivalInfo,
        contact: {
          lastName: contactLastName,
          firstName: contactFirstName,
          patronymic: contactPatronymic,
          phone: contactPhone,
          email: contactEmail,
        },
        paymentMethod: selectedPayment,
      },
    });
  };

  return (
    <div className={styles['order-payment-page']}>
      <SearchHero
        fromCity={departureInfo?.from?.city?.name || ''}
        toCity={departureInfo?.to?.city?.name || ''}
        dateStart={departureInfo?.from?.datetime ? new Date(departureInfo.from.datetime * 1000) : null}
        dateEnd={arrivalInfo?.from?.datetime ? new Date(arrivalInfo.from.datetime * 1000) : null}
        setFromCity={() => {}}
        setToCity={() => {}}
        setDateStart={() => {}}
        setDateEnd={() => {}}
        formLoading={false}
        onSubmit={() => {}}
      />
      <ProgressSteps activeStep={2} />

      <div className={styles['order-payment-content']}>
        <aside className={styles['sidebar']}>
          <TripDetailsSidebar
            departureInfo={departureInfo}
            arrivalInfo={arrivalInfo}
            passengers={passengers}
            selectedSeats={selectedSeats}
            totalPrice={totalPrice}
          />
        </aside>
        <div className={styles['right-column']}>
          <div className={styles['main-content']}>
            <div className={styles['payment-block']}>
              <div className={styles['payment-title']}>
                <h2>Персональные данные</h2>
              </div>
              <div className={styles['payment-details']}>
                <div className={styles['contact-row']}>
                  <div className={styles['form-group']}>
                    <label>Фамилия</label>
                    <input
                      type="text"
                      value={contactLastName}
                      onChange={(e) => setContactLastName(e.target.value)}
                      placeholder="Иванов"
                      required
                    />
                  </div>
                  <div className={styles['form-group']}>
                    <label>Имя</label>
                    <input
                      type="text"
                      value={contactFirstName}
                      onChange={(e) => setContactFirstName(e.target.value)}
                      placeholder="Иван"
                      required
                    />
                  </div>
                  <div className={styles['form-group']}>
                    <label>Отчество</label>
                    <input
                      type="text"
                      value={contactPatronymic}
                      onChange={(e) => setContactPatronymic(e.target.value)}
                      placeholder="Иванович"
                    />
                  </div>
                </div>

                <div className={styles['contact-row-contacts']}>
                  <h3>Контактный телефон</h3>
                  <div className={styles['form-group']}>
                    <input
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+7 ___ ___ __ __"
                      required
                    />
                  </div>

                  <h3>E-mail</h3>
                  <div className={styles['form-group']}>
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="inbox@gmail.ru"
                    />
                  </div>
                </div>
                <div className={styles['payment-dashed-divider']} />
              </div>
            </div>

            <div className={styles['payment-block']}>
              <div className={styles['payment-title']}>
                <h2>Способ оплаты</h2>
              </div>
              <div className={styles['payment-options']}>
                <div className={styles['payment-option']}>
                  <label className={styles['radio-label']}>
                    <input
                      type="radio"
                      name="payment"
                      value="online"
                      checked={selectedPayment === 'online'}
                      onChange={() => setSelectedPayment('online')}
                    />
                    <span>Онлайн</span>
                  </label>
                  <div className={styles['online-methods']}>
                    <span>Банковской картой</span>
                    <span>PayPal</span>
                    <span>Visa QIWI Wallet</span>
                  </div>
                </div>

                <div className={styles['payment-dashed-divider']} />

                <div className={styles['payment-option']}>
                  <label className={styles['radio-label']}>
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={selectedPayment === 'cash'}
                      onChange={() => setSelectedPayment('cash')}
                    />
                    <span>Наличными</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {error && <div className={styles['error-message']}>{error}</div>}

          <div className={styles['action-buttons']}>
            <button className={styles['next-button']} onClick={handleNext}>
              Далее
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPayment;