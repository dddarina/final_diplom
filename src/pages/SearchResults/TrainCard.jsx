import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './TrainCard.module.scss';
import trainIcon from '../../assets/train-card.svg';
import arrowIcon from '../../assets/arrow-card.svg';
import arrowYellowIcon from '../../assets/yellow-arrow-card.svg';
import rubleIcon from '../../assets/ruble-sign.svg';
import wifiIcon from '../../assets/wifi-icon.svg';
import expressIcon from '../../assets/express-icon.svg';
import coffeeCupIcon from '../../assets/coffee-icon.svg';

const SeatCountWithTooltip = ({ count, top = 0, bottom = 0, side = 0 }) => {
    const [showTooltip, setShowTooltip] = useState(false);

    return (
        <span
            className={styles.seat_count}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            style={{ position: 'relative', cursor: 'help' }}
        >
            {count}
            {showTooltip && (
                <span className={styles.tooltip}>
                    {top !== undefined && <span>Верхних: {top}</span>}
                    {bottom !== undefined && <span>Нижних: {bottom}</span>}
                    {side !== undefined && side > 0 && <span>Боковых: {side}</span>}
                </span>
            )}
        </span>
    );
};

const TrainCard = ({
    train,
    noMargin = false,
    customButtonClass = '',
    noAmenitiesMargin = false,
    buttonText = 'Выбрать места',
    onButtonClick = null,
}) => {
    const { departure, arrival } = train;

    const formatTime = (timestamp) => {
        if (!timestamp) return '';
        const date = new Date(timestamp * 1000);
        return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    };

    const formatDuration = (seconds) => {
        if (!seconds) return '';
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        return `${hours} : ${minutes}`;
    };

    const formatCityName = (name) => {
        if (!name) return '';
        return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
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
        <div className={styles.train_card__seat_types_grid}>
            {types.map((seat) => (
                <div key={seat.type} className={styles.train_card__seat_row}>
                    <span className={styles.train_card__seat_name}>{seat.type}</span>
                    <SeatCountWithTooltip
                        count={seat.available}
                        top={seat.top}
                        bottom={seat.bottom}
                        side={seat.side}
                    />
                    <div className={styles.train_card__seat_price}>
                        <span><span className={styles.train_card__price_span}>от </span>{seat.price.toLocaleString('ru-RU')}</span>
                        <img src={rubleIcon} alt="₽" className={styles.train_card__ruble_icon} />
                    </div>
                </div>
            ))}
        </div>
    );
    const renderButton = () => {
        const buttonClassName = `${styles.train_card__select_button} ${customButtonClass}`;
        if (onButtonClick) {
            return (
                <button className={buttonClassName} onClick={onButtonClick}>
                    {buttonText}
                </button>
            );
        }

        const linkTo = `/train-selection?departureId=${departure._id}${arrival ? `&arrivalId=${arrival._id}` : ''}`;
        return (
            <Link to={linkTo} state={{ departure, arrival }} className={buttonClassName}>
                {buttonText}
            </Link>
        );
    };
    const departureSeatTypes = getAvailableSeatTypes(departure);
    const arrivalSeatTypes = arrival ? getAvailableSeatTypes(arrival) : null;

    const amenityIcons = [];
    if (departure.have_wifi) amenityIcons.push(<img key="wifi" src={wifiIcon} alt="Wi-Fi" className={styles.amenity_icon} />);
    if (departure.is_express) amenityIcons.push(<img key="express" src={expressIcon} alt="Экспресс" className={styles.amenity_icon} />);
    amenityIcons.push(<img key="meal" src={coffeeCupIcon} alt="Питание" className={styles.amenity_icon} />);
    return (
        <div className={`${styles.train_card} ${noMargin ? styles.no_margin : ''}`}>
            <div className={styles.train_card__left}>
                <img src={trainIcon} alt="Поезд" className={styles.train_card__train_icon} />
                <div className={styles.train_card__train_name}>
                    {departure.train?.name || 'Неизвестно'}
                </div>
                <div className={styles.train_card__route}>
                    <span className={styles.train_card__city}>
                        {formatCityName(departure.from?.city?.name)}
                    </span>
                    <img src={arrowIcon} alt="→" className={styles.train_card__route_arrow} />
                    <span className={styles.train_card__city}>
                        {formatCityName(departure.to?.city?.name)}
                    </span>
                </div>
            </div>

            <div className={styles.train_card__center}>
                <div className={styles.train_card__time_cell}>
                    <div className={styles.train_card__time}>{formatTime(departure.from?.datetime)}</div>
                    <div className={styles.train_card__city_small}>
                        {formatCityName(departure.from?.city?.name)}
                    </div>
                    <div className={styles.train_card__station}>{departure.from?.railway_station_name}</div>
                </div>
                <div className={styles.train_card__duration_cell}>
                    <span>{formatDuration(departure.duration)}</span>
                    <img src={arrowYellowIcon} alt="→" className={styles.train_card__duration_arrow} />
                </div>
                <div className={styles.train_card__time_cell}>
                    <div className={styles.train_card__time}>{formatTime(departure.to?.datetime)}</div>
                    <div className={styles.train_card__city_small}>
                        {formatCityName(departure.to?.city?.name)}
                    </div>
                    <div className={styles.train_card__station}>{departure.to?.railway_station_name}</div>
                </div>

                {arrival && (
                    <>
                        <div className={styles.train_card__time_cell}>
                            <div className={styles.train_card__time}>{formatTime(arrival.from?.datetime)}</div>
                            <div className={styles.train_card__city_small}>
                                {formatCityName(arrival.from?.city?.name)}
                            </div>
                            <div className={styles.train_card__station}>{arrival.from?.railway_station_name}</div>
                        </div>
                        <div className={styles.train_card__duration_cell}>
                            <span>{formatDuration(arrival.duration)}</span>
                            <img
                                src={arrowYellowIcon}
                                alt="→"
                                className={`${styles.train_card__duration_arrow} ${styles.reversed}`}
                            />
                        </div>
                        <div className={styles.train_card__time_cell}>
                            <div className={styles.train_card__time}>{formatTime(arrival.to?.datetime)}</div>
                            <div className={styles.train_card__city_small}>
                                {formatCityName(arrival.to?.city?.name)}
                            </div>
                            <div className={styles.train_card__station}>{arrival.to?.railway_station_name}</div>
                        </div>
                    </>
                )}
            </div>

            <div className={styles.train_card__right}>
                <div className={styles.train_card__seat_blocks}>
                    <div className={styles.train_card__seat_block}>
                        {renderSeatTypes(departureSeatTypes)}
                    </div>
                    {arrival && (
                        <div className={styles.train_card__seat_block}>
                            {renderSeatTypes(arrivalSeatTypes)}
                        </div>
                    )}
                </div>
                {amenityIcons.length > 0 && (
                    <div className={`${styles.train_card__amenities} ${noAmenitiesMargin ? styles.no_amenities_margin : ''}`}>
                        {amenityIcons}
                    </div>
                )}
                <div className={styles.train_card__button_wrapper}>
                    {renderButton()}
                </div>
            </div>
        </div>
    );
};

export default TrainCard;