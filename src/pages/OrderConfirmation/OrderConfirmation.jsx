import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SearchHero from '../../components/SearchHero/SearchHero';
import ProgressSteps from '../../components/ProgressSteps/ProgressSteps';
import TripDetailsSidebar from '../PassengerInfo/TripDetailsSidebar';
import styles from './OrderConfirmation.module.scss';
import trainCardStyles from '../SearchResults/TrainCard.module.scss';

import personIcon from '../../assets/person.svg';
import rubleIcon from '../../assets/ruble-sign.svg';
import trainIcon from '../../assets/train-card.svg';
import arrowIcon from '../../assets/arrow-card.svg';
import arrowYellowIcon from '../../assets/yellow-arrow-card.svg';
import coffeeCupIcon from '../../assets/coffee-cup.svg';
import coffeeLineIcon from '../../assets/coffee-line.svg';
import wifiIcon from '../../assets/wifi-icon.svg';
import expressIcon from '../../assets/express-icon.svg';

import { API_BASE_URL } from '../../pages/TrainSelection/constants';

const SeatCountWithTooltip = ({ count, top = 0, bottom = 0, side = 0 }) => {
    const [showTooltip, setShowTooltip] = useState(false);
    return (
        <span
            className={trainCardStyles.seat_count}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            style={{ position: 'relative', cursor: 'help' }}
        >
            {count}
            {showTooltip && (
                <span className={trainCardStyles.tooltip}>
                    {top !== undefined && <span>Верхних: {top}</span>}
                    {bottom !== undefined && <span>Нижних: {bottom}</span>}
                    {side !== undefined && side > 0 && <span>Боковых: {side}</span>}
                </span>
            )}
        </span>
    );
};

const CoffeeIcon = () => (
    <div className={trainCardStyles.coffee_icon}>
        <img src={coffeeCupIcon} alt="Питание" className={trainCardStyles.coffee_cup} />
        <img src={coffeeLineIcon} alt="" className={trainCardStyles.coffee_line} />
    </div>
);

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

    const formatTime = (timestamp) => {
        if (!timestamp) return '';
        const date = new Date(timestamp * 1000);
        return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    };

    const formatCityName = (name) => {
        if (!name) return '';
        return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    };

    const formatDuration = (seconds) => {
        if (!seconds) return '';
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        return `${hours} : ${minutes}`;
    };

    const convertBirthday = (dateStr) => {
        if (!dateStr) return '';
        const parts = dateStr.split('.');
        if (parts.length === 3) {
            return `${parts[2]}-${parts[1]}-${parts[0]}`;
        }
        return dateStr;
    };

    const getAvailableSeatTypes = (direction) => {
        const types = [];
        const priceInfo = direction.price_info || {};
        const seatsInfo = direction.available_seats_info || {};

        if (direction.have_first_class) {
            const priceData = priceInfo.first || {};
            const available = seatsInfo.first || 0;
            types.push({
                type: 'Люкс',
                price: priceData.price || direction.min_price,
                available: available,
            });
        }
        if (direction.have_second_class) {
            const priceData = priceInfo.second || {};
            const available = seatsInfo.second || 0;
            types.push({
                type: 'Купе',
                price: priceData.price || direction.min_price,
                available: available,
            });
        }
        if (direction.have_third_class) {
            const priceData = priceInfo.third || {};
            const available = seatsInfo.third || 0;
            types.push({
                type: 'Плацкарт',
                price: priceData.price || direction.min_price,
                available: available,
            });
        }
        if (direction.have_fourth_class) {
            const priceData = priceInfo.fourth || {};
            const available = seatsInfo.fourth || 0;
            types.push({
                type: 'Сидячий',
                price: priceData.price || direction.min_price,
                available: available,
            });
        }
        return types;
    };

    const renderSeatTypes = (types) => (
        <div className={trainCardStyles.train_card__seat_types_grid}>
            {types.map((seat) => (
                <div key={seat.type} className={trainCardStyles.train_card__seat_row}>
                    <span className={trainCardStyles.train_card__seat_name}>{seat.type}</span>
                    <SeatCountWithTooltip
                        count={seat.available}
                        top={seat.top}
                        bottom={seat.bottom}
                        side={seat.side}
                    />
                    <div className={trainCardStyles.train_card__seat_price}>
                        <span><span className={trainCardStyles.train_card__price_span}>от </span>{seat.price.toLocaleString('ru-RU')}</span>
                        <img src={rubleIcon} alt="₽" className={trainCardStyles.train_card__ruble_icon} />
                    </div>
                </div>
            ))}
        </div>
    );

    const departureSeatTypes = getAvailableSeatTypes(departureInfo);
    const arrivalSeatTypes = arrivalInfo ? getAvailableSeatTypes(arrivalInfo) : null;

    const amenityIcons = [];
    if (departureInfo.have_wifi) amenityIcons.push(<img key="wifi" src={wifiIcon} alt="Wi-Fi" className={trainCardStyles.amenity_icon} />);
    if (departureInfo.is_express) amenityIcons.push(<img key="express" src={expressIcon} alt="Экспресс" className={trainCardStyles.amenity_icon} />);
    amenityIcons.push(<CoffeeIcon key="meal" />);

    const handleEditTrain = () => {
        navigate('/train-selection', { state: { departure: departureInfo, arrival: arrivalInfo } });
    };

    const handleEditPassengers = () => {
        navigate('/passenger-info', { state: { selectedSeats, passengers, departureInfo, arrivalInfo } });
    };

    const handleEditPayment = () => {
        navigate('/order-payment', { state: { passengersData, totalPrice, selectedSeats, departureInfo, arrivalInfo } });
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

                const seatInfo = {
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
                };
                orderData.departure.seats.push(seatInfo);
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

                    const seatInfo = {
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
                    };
                    orderData.arrival.seats.push(seatInfo);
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

            navigate('/order-success', {
                state: {
                    orderNumber: result.orderNumber || result.id || 'неизвестен',
                    totalPrice,
                    passengerName: passengersData.find(p => p.type === 'adult')?.lastName + ' ' +
                        passengersData.find(p => p.type === 'adult')?.firstName,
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
                    />
                </aside>

                <div className={styles['right-column']}>
                    <div className={styles['main-content']}>
                        <div className={styles['block']}>
                            <div className={styles['block-header']}>
                                <h3 className={styles['block-title']}>Поезд</h3>
                            </div>
                            <div className={trainCardStyles.train_card}>
                                <div className={trainCardStyles.train_card__left}>
                                    <img src={trainIcon} alt="Поезд" className={trainCardStyles.train_card__train_icon} />
                                    <div className={trainCardStyles.train_card__train_name}>
                                        {departureInfo.train?.name || 'Неизвестно'}
                                    </div>
                                    <div className={trainCardStyles.train_card__route}>
                                        <span className={trainCardStyles.train_card__city}>
                                            {formatCityName(departureInfo.from?.city?.name)}
                                        </span>
                                        <img src={arrowIcon} alt="→" className={trainCardStyles.train_card__route_arrow} />
                                        <span className={trainCardStyles.train_card__city}>
                                            {formatCityName(departureInfo.to?.city?.name)}
                                        </span>
                                    </div>
                                </div>

                                <div className={trainCardStyles.train_card__center}>
                                    <div className={trainCardStyles.train_card__time_cell}>
                                        <div className={trainCardStyles.train_card__time}>{formatTime(departureInfo.from?.datetime)}</div>
                                        <div className={trainCardStyles.train_card__city_small}>
                                            {formatCityName(departureInfo.from?.city?.name)}
                                        </div>
                                        <div className={trainCardStyles.train_card__station}>{departureInfo.from?.railway_station_name}</div>
                                    </div>
                                    <div className={trainCardStyles.train_card__duration_cell}>
                                        <span>{formatDuration(departureInfo.duration)}</span>
                                        <img src={arrowYellowIcon} alt="→" className={trainCardStyles.train_card__duration_arrow} />
                                    </div>
                                    <div className={trainCardStyles.train_card__time_cell}>
                                        <div className={trainCardStyles.train_card__time}>{formatTime(departureInfo.to?.datetime)}</div>
                                        <div className={trainCardStyles.train_card__city_small}>
                                            {formatCityName(departureInfo.to?.city?.name)}
                                        </div>
                                        <div className={trainCardStyles.train_card__station}>{departureInfo.to?.railway_station_name}</div>
                                    </div>

                                    {arrivalInfo && (
                                        <>
                                            <div className={trainCardStyles.train_card__time_cell}>
                                                <div className={trainCardStyles.train_card__time}>{formatTime(arrivalInfo.from?.datetime)}</div>
                                                <div className={trainCardStyles.train_card__city_small}>
                                                    {formatCityName(arrivalInfo.from?.city?.name)}
                                                </div>
                                                <div className={trainCardStyles.train_card__station}>{arrivalInfo.from?.railway_station_name}</div>
                                            </div>
                                            <div className={trainCardStyles.train_card__duration_cell}>
                                                <span>{formatDuration(arrivalInfo.duration)}</span>
                                                <img
                                                    src={arrowYellowIcon}
                                                    alt="→"
                                                    className={`${trainCardStyles.train_card__duration_arrow} ${trainCardStyles.reversed}`}
                                                />
                                            </div>
                                            <div className={trainCardStyles.train_card__time_cell}>
                                                <div className={trainCardStyles.train_card__time}>{formatTime(arrivalInfo.to?.datetime)}</div>
                                                <div className={trainCardStyles.train_card__city_small}>
                                                    {formatCityName(arrivalInfo.to?.city?.name)}
                                                </div>
                                                <div className={trainCardStyles.train_card__station}>{arrivalInfo.to?.railway_station_name}</div>
                                            </div>
                                        </>
                                    )}
                                </div>

                                <div className={trainCardStyles.train_card__right}>
                                    <div className={trainCardStyles.train_card__seat_blocks}>
                                        <div className={trainCardStyles.train_card__seat_block}>
                                            {renderSeatTypes(departureSeatTypes)}
                                        </div>
                                        {arrivalInfo && (
                                            <div className={trainCardStyles.train_card__seat_block}>
                                                {renderSeatTypes(arrivalSeatTypes)}
                                            </div>
                                        )}
                                    </div>
                                    {amenityIcons.length > 0 && (
                                        <div className={trainCardStyles.train_card__amenities}>
                                            {amenityIcons}
                                        </div>
                                    )}
                                    <div className={trainCardStyles.train_card__button_wrapper}>
                                        <button
                                            className={trainCardStyles.train_card__select_button}
                                            onClick={handleEditTrain}
                                        >
                                            Изменить
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={styles['main-content']}>
                        <div className={styles['block']}>
                            <div className={styles['block-header']}>
                                <h3 className={styles['block-title']}>Пассажиры</h3>
                            </div>
                            {passengersData.map(passenger => (
                                <div key={passenger.id} className={styles['passenger-item']}>
                                    <img src={personIcon} alt="Пассажир" className={styles['passenger-icon']} />
                                    <div className={styles['passenger-info']}>
                                        <div className={styles['passenger-name']}>{passenger.lastName} {passenger.firstName} {passenger.patronymic}</div>
                                        <div className={styles['passenger-details']}>
                                            <span>Пол: {passenger.gender ? 'М' : 'Ж'}</span>
                                            <span>Дата рождения: {passenger.birthday}</span>
                                            <span>{passenger.documentType} {passenger.documentData}</span>
                                        </div>
                                    </div>
                                    <div className={styles['passenger-price']}>
                                        <span className={styles['price-value']}>{passenger.seat?.totalPrice || 0}</span>
                                        <img src={rubleIcon} alt="₽" className={styles['ruble-icon']} />
                                    </div>
                                </div>
                            ))}

                            <button className={styles['edit-button']} onClick={handleEditPassengers}>Изменить</button>
                        </div>
                    </div>
                    <div className={styles['main-content']}>
                        <div className={styles['block']}>
                            <div className={styles['block-header']}>
                                <h3 className={styles['block-title']}>Способ оплаты</h3>
                            </div>

                            <div className={styles['content-block']}>
                                <div className={styles['payment-method-display']}>
                                    {paymentMethod === 'cash' ? 'Наличными' : 'Онлайн'}
                                </div>

                                <div className={styles['edit-wrapper']}>
                                    <button className={styles['edit-button']} onClick={handleEditPayment}>Изменить</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {error && <div className={styles['error-message']}>{error}</div>}

                    <div className={styles['confirm-wrapper']}>
                        <button
                            className={styles['confirm-button']}
                            onClick={handleConfirm}
                            disabled={loading}
                        >
                            {loading ? 'Оформление...' : 'Подтвердить'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderConfirmation;