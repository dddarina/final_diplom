import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SearchHero from '../../components/SearchHero/SearchHero';
import ProgressSteps from '../../components/ProgressSteps/ProgressSteps';
import TripDetailsSidebar from '../PassengerInfo/TripDetailsSidebar';
import Popup from '../../components/Popup/Popup';
import ContactForm from '../../components/ContactForm/ContactForm';
import PaymentMethod from '../../components/PaymentMethod/PaymentMethod';
import { validatePhone, validateEmail } from '../../utils/orderPaymentUtils';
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
    contact = null,
    paymentMethod = null,
  } = location.state;

  const [contactLastName, setContactLastName] = useState(contact?.lastName || '');
  const [contactFirstName, setContactFirstName] = useState(contact?.firstName || '');
  const [contactPatronymic, setContactPatronymic] = useState(contact?.patronymic || '');
  const [contactPhone, setContactPhone] = useState(contact?.phone || '');
  const [contactEmail, setContactEmail] = useState(contact?.email || '');
  const [selectedPayment, setSelectedPayment] = useState(paymentMethod || 'cash');

  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  const passengers = {
    adults: passengersData.filter(p => p.type === 'adult').length,
    children: passengersData.filter(p => p.type === 'child').length,
    infants: passengersData.filter(p => p.type === 'infant').length,
  };

  const handleNext = () => {
    if (!contactLastName.trim()) {
      setPopupMessage('Поле «Фамилия» обязательно для заполнения!');
      setShowPopup(true);
      return;
    }
    if (!contactFirstName.trim()) {
      setPopupMessage('Поле «Имя» обязательно для заполнения!');
      setShowPopup(true);
      return;
    }
    if (!contactPhone.trim()) {
      setPopupMessage('Поле «Телефон» обязательно для заполнения!');
      setShowPopup(true);
      return;
    }
    if (!validatePhone(contactPhone)) {
      setPopupMessage('Номер телефона должен содержать минимум 10 цифр.');
      setShowPopup(true);
      return;
    }
    if (contactEmail && !validateEmail(contactEmail)) {
      setPopupMessage('Введите корректный e-mail (например, name@domain.ru).');
      setShowPopup(true);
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
          lastName: contactLastName.trim(),
          firstName: contactFirstName.trim(),
          patronymic: contactPatronymic.trim(),
          phone: contactPhone.trim(),
          email: contactEmail.trim(),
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
        setFromCity={() => { }}
        setToCity={() => { }}
        setDateStart={() => { }}
        setDateEnd={() => { }}
        formLoading={false}
        onSubmit={() => { }}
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
            passengersData={passengersData}
          />
        </aside>
        <div className={styles['right-column']}>
          <div className={styles['main-content']}>
            <ContactForm
              contactLastName={contactLastName}
              setContactLastName={setContactLastName}
              contactFirstName={contactFirstName}
              setContactFirstName={setContactFirstName}
              contactPatronymic={contactPatronymic}
              setContactPatronymic={setContactPatronymic}
              contactPhone={contactPhone}
              setContactPhone={setContactPhone}
              contactEmail={contactEmail}
              setContactEmail={setContactEmail}
              formLoading={false}
            />
            <PaymentMethod
              selectedPayment={selectedPayment}
              setSelectedPayment={setSelectedPayment}
            />
          </div>
          <div className={styles['action-buttons']}>
            <button className={styles['next-button']} onClick={handleNext}>
              Купить билеты
            </button>
          </div>
        </div>
      </div>

      {showPopup && <Popup message={popupMessage} onClose={() => setShowPopup(false)} />}
    </div>
  );
};

export default OrderPayment;