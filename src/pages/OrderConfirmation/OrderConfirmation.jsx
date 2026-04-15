import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SearchHero from '../../components/SearchHero/SearchHero';
import ProgressSteps from '../../components/ProgressSteps/ProgressSteps';
import TripDetailsSidebar from '../PassengerInfo/TripDetailsSidebar';
import OrderDetails from './OrderDetails';
import styles from './OrderConfirmation.module.scss';
import { API_BASE_URL } from '../../pages/TrainSelection/constants';

const OrderConfirmation = () => {
    const location = useLocation();
    const navigate = useNavigate();

    if (!location.state) {
        navigate('/order-payment');
        return null;
    }

    const {
        passengersData = [],
        totalPrice = 0,
        selectedSeats = [],
        departureInfo,
        arrivalInfo,
        contact,
        paymentMethod,
    } = location.state;

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const passengers = {
        adults: passengersData.filter(p => p.type === 'adult').length,
        children: passengersData.filter(p => p.type === 'child').length,
        infants: passengersData.filter(p => p.type === 'infant').length
    };

    const convertBirthday = (dateStr) => {
        if (!dateStr) return '';
        const parts = dateStr.split('.');
        if (parts.length === 3) return `${parts[2]}-${parts[1]}-${parts[0]}`;
        return dateStr;
    };

    const handleEditTrain = () => {
        navigate('/train-selection', { state: { departure: departureInfo, arrival: arrivalInfo } });
    };

    const handleEditPassengers = () => {
        navigate('/passenger-info', {
            state: {
                selectedSeats,
                passengers: {
                    adults: passengers.adults,
                    children: passengers.children,
                    infants: passengers.infants
                },
                departureInfo,
                arrivalInfo,
                passengersData,
                contact,
                paymentMethod,
                totalPrice,
            },
        });
    };

    const handleEditPayment = () => {
        navigate('/order-payment', {
            state: { passengersData, totalPrice, selectedSeats, departureInfo, arrivalInfo, contact, paymentMethod },
        });
    };

    const handleConfirm = async () => {
        setLoading(true);
        setError('');

        try {
            const orderData = {
                user: {
                    first_name: contact.firstName,
                    last_name: contact.lastName,
                    patronymic: contact.patronymic,
                    phone: contact.phone,
                    email: contact.email,
                    payment_method: paymentMethod,
                },
                departure: {
                    route_direction_id: departureInfo._id,
                    seats: [],
                },
            };

            passengersData.forEach((passenger) => {
                if (passenger.type === 'infant') return;
                const seat = selectedSeats.find(s =>
                    s.directionId === departureInfo._id &&
                    s.seatIndex === passenger.seat?.seatIndex &&
                    s.carriageId === passenger.seat?.carriage?._id
                );
                if (!seat) return;

                orderData.departure.seats.push({
                    coach_id: seat.carriageId,
                    person_info: {
                        is_adult: passenger.type === 'adult',
                        first_name: passenger.firstName,
                        last_name: passenger.lastName,
                        patronymic: passenger.patronymic,
                        gender: passenger.gender,
                        birthday: convertBirthday(passenger.birthday),
                        document_type: passenger.documentType,
                        document_data: passenger.documentData,
                    },
                    seat_number: seat.seatIndex,
                    is_child: passenger.type === 'child',
                    include_children_seat: false,
                });
            });

            if (arrivalInfo) {
                orderData.arrival = {
                    route_direction_id: arrivalInfo._id,
                    seats: [],
                };
                passengersData.forEach((passenger) => {
                    if (passenger.type === 'infant') return;
                    const seat = selectedSeats.find(s =>
                        s.directionId === arrivalInfo._id &&
                        s.seatIndex === passenger.seat?.seatIndex &&
                        s.carriageId === passenger.seat?.carriage?._id
                    );
                    if (!seat) return;

                    orderData.arrival.seats.push({
                        coach_id: seat.carriageId,
                        person_info: {
                            is_adult: passenger.type === 'adult',
                            first_name: passenger.firstName,
                            last_name: passenger.lastName,
                            patronymic: passenger.patronymic,
                            gender: passenger.gender,
                            birthday: convertBirthday(passenger.birthday),
                            document_type: passenger.documentType,
                            document_data: passenger.documentData,
                        },
                        seat_number: seat.seatIndex,
                        is_child: passenger.type === 'child',
                        include_children_seat: false,
                    });
                });
            }

            const response = await fetch(`${API_BASE_URL}/order`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Ошибка при оформлении заказа');
            }

            const result = await response.json();
            const orderNumber = result.orderNumber || result.id || `ORD-${Date.now()}`;
            const adultPassenger = passengersData.find(p => p.type === 'adult');

            navigate('/order-success', {
                state: {
                    orderNumber,
                    totalPrice,
                    passengerLastName: adultPassenger?.lastName || '',
                    passengerFirstName: adultPassenger?.firstName || '',
                    passengerPatronymic: adultPassenger?.patronymic || '',
                },
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles['order-confirmation-page']}>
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
            <ProgressSteps activeStep={3} />

            <div className={styles['order-confirmation-content']}>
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
                    <OrderDetails
                        departureInfo={departureInfo}
                        arrivalInfo={arrivalInfo}
                        passengersData={passengersData}
                        paymentMethod={paymentMethod}
                        onEditTrain={handleEditTrain}
                        onEditPassengers={handleEditPassengers}
                        onEditPayment={handleEditPayment}
                    />

                    {error && <div className={styles['error-message']}>{error}</div>}

                    <div className={styles['confirm-wrapper']}>
                        <button className={styles['confirm-button']} onClick={handleConfirm} disabled={loading}>
                            {loading ? 'Оформление...' : 'Подтвердить'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderConfirmation;