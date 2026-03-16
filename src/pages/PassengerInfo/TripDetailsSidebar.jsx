import React, { useState } from 'react';
import styles from './PassengerInfo.module.scss';
import personIcon from '../../assets/person.svg'; 
import rubleIcon from '../../assets/ruble-sign.svg';
import plusIcon from '../../assets/plus.svg';
import minusIcon from '../../assets/minus.svg';
import yellowIcon from '../../assets/yellow-arrow-card.svg'

const TripDetailsSidebar = ({ departureInfo, arrivalInfo, passengers, selectedSeats, totalPrice }) => {
    const [expandedDeparture, setExpandedDeparture] = useState(true);
    const [expandedArrival, setExpandedArrival] = useState(true);
    const [expandedPassengers, setExpandedPassengers] = useState(true);
    const formatTime = (timestamp) => {
        if (!timestamp) return '';
        const date = new Date(timestamp * 1000);
        return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    };

    const formatDate = (timestamp) => {
        if (!timestamp) return '';
        const date = new Date(timestamp * 1000);
        return date.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
    };

    const formatDuration = (seconds) => {
        if (!seconds) return '';
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        return `${hours} : ${minutes}`;
    };

    return (
        <aside className={styles['sidebar']}>
            <div className={styles['trip-details']}>
                <div className={styles['direction-block']}>
                    <h3 className={styles['sidebar-title']}>Детали поездки</h3>
                </div>
                {departureInfo && (
                    <div className={styles['direction-block']}>
                        <div className={styles['direction-header']}>
                            <div className={styles['direction-label']}>
                                <div className={styles['direction-icon']}>
                                    <img src={yellowIcon} alt="→" />
                                </div>
                                <span className={styles['direction-name']}>Туда</span>
                                <span className={styles['direction-date']}>
                                    {formatDate(departureInfo.from?.datetime)}
                                </span>
                            </div>
                            <button
                                className={styles['expand-btn']}
                                onClick={() => setExpandedDeparture(!expandedDeparture)}
                            >

                                <img src={expandedDeparture ? minusIcon : plusIcon} alt="toggle" />
                            </button>
                        </div>

                        {expandedDeparture && (
                            <div className={styles['direction-details']}>
                                <div className={styles['train-number']}>
                                    <span className={styles['label']}>№ Поезда</span>
                                    <span className={styles['value']}>{departureInfo.train?.name || '116С'}</span>
                                </div>
                                <div className={styles['train-name']}>
                                    <span className={styles['label']}>Название</span>
                                    <span className={styles['value_city']}>Адлер<br />Санкт-Петербург</span>
                                </div>
                                <div className={styles['time-info']}>
                                    <div className={styles['time-item']}>
                                        <div className={styles['block']}>
                                            <div className={styles['arrival']}>
                                                <span className={styles['time']}>{formatTime(departureInfo.from?.datetime)}</span>
                                                <span className={styles['date']}>
                                                    {formatDate(departureInfo.from?.datetime)}
                                                </span>
                                            </div>
                                            <div className={styles['duration-block']}>
                                                <div className={styles['duration']}>{formatDuration(departureInfo.duration)}</div>
                                                <div className={styles['direction-arrow']}>
                                                    <img src={yellowIcon} alt="→" />
                                                </div>
                                            </div>
                                            <div className={styles['departure']}>
                                                <span className={styles['time']}>{formatTime(departureInfo.to?.datetime)}</span>
                                                <span className={styles['date']}>
                                                    {formatDate(departureInfo.from?.datetime)}
                                                </span>
                                            </div>
                                        </div>
                                        <div className={styles['block-down']}>
                                            <div className={styles['arrival']}>
                                                <span className={styles['city']}>{departureInfo.from?.city?.name}</span>
                                                <span className={styles['station']}>{departureInfo.from?.railway_station_name}</span>
                                            </div>
                                            <div className={styles['departure']}>
                                                <span className={styles['city']}>{departureInfo.to?.city?.name}</span>
                                                <span className={styles['station']}>{departureInfo.to?.railway_station_name}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {arrivalInfo && (
                    <div className={styles['direction-block']}>
                        <div className={styles['direction-header']}>
                            <div className={styles['direction-icon']}>
                                <img src={yellowIcon} alt="→" style={{ transform: 'rotate(180deg)' }} />
                            </div>
                            <span className={styles['direction-name']}>Обратно</span>
                            <span className={styles['direction-date']}>
                                {formatDate(arrivalInfo.from?.datetime)}
                            </span>
                            <button
                                className={styles['expand-btn']}
                                onClick={() => setExpandedArrival(!expandedArrival)}
                            >
                                <img src={expandedArrival ? minusIcon : plusIcon} alt="toggle" />
                            </button>
                        </div>


                        {expandedArrival && (
                            <div className={styles['direction-details']}>
                                <div className={styles['train-number']}>
                                    <span className={styles['label']}>№ Поезда</span>
                                    <span className={styles['value']}>{departureInfo.train?.name || '116С'}</span>
                                </div>
                                <div className={styles['train-name']}>
                                    <span className={styles['label']}>Название</span>
                                    <span className={styles['value_city']}>Адлер<br />Санкт-Петербург</span>
                                </div>
                                <div className={styles['time-info']}>
                                    <div className={styles['time-item']}>
                                        <div className={styles['block']}>
                                            <div className={styles['arrival']}>
                                                <span className={styles['time']}>{formatTime(departureInfo.from?.datetime)}</span>
                                                <span className={styles['date']}>
                                                    {formatDate(departureInfo.from?.datetime)}
                                                </span>
                                            </div>
                                            <div className={styles['duration-block']}>
                                                <div className={styles['duration']}>{formatDuration(departureInfo.duration)}</div>
                                                <div className={styles['direction-arrow']}>
                                                    <img src={yellowIcon} alt="→" style={{ transform: 'rotate(180deg)' }} />
                                                </div>
                                            </div>
                                            <div className={styles['departure']}>
                                                <span className={styles['time']}>{formatTime(departureInfo.to?.datetime)}</span>
                                                <span className={styles['date']}>
                                                    {formatDate(departureInfo.from?.datetime)}
                                                </span>
                                            </div>
                                        </div>
                                        <div className={styles['block-down']}>
                                            <div className={styles['arrival']}>
                                                <span className={styles['city']}>{departureInfo.from?.city?.name}</span>
                                                <span className={styles['station']}>{departureInfo.from?.railway_station_name}</span>
                                            </div>
                                            <div className={styles['departure']}>
                                                <span className={styles['city']}>{departureInfo.to?.city?.name}</span>
                                                <span className={styles['station']}>{departureInfo.to?.railway_station_name}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                <div className={styles['direction-block']}>
                    <div className={styles['direction-header']}>
                        <div className={styles['direction-label']}>
                            <div className={styles['person-icon']}>
                                <img src={personIcon} alt="👤" />
                            </div>
                            <span className={styles['direction-name']}>Пассажиры</span>
                        </div>
                        <button
                            className={styles['expand-btn']}
                            onClick={() => setExpandedPassengers(!expandedPassengers)}
                        >
                            <img src={expandedPassengers ? minusIcon : plusIcon} alt="toggle" />
                        </button>
                    </div>

                    {expandedPassengers && (
                            <div className={styles['passenger-summary']}>
                                {passengers.adults > 0 && (
                                    <div className={styles['summary-row']}>
                                        <span>{passengers.adults} Взрослые</span>
                                        <span className={styles['price-value']}>
                                            {selectedSeats.slice(0, passengers.adults).reduce((acc, s) => acc + (s.totalPrice || 0), 0)}
                                            <img src={rubleIcon} alt="₽" className={styles['ruble-icon']} />
                                        </span>
                                    </div>
                                )}
                                {passengers.children > 0 && (
                                    <div className={styles['summary-row']}>
                                        <span>{passengers.children} Ребенок</span>
                                        <span className={styles['price-value']}>
                                            {selectedSeats.slice(passengers.adults, passengers.adults + passengers.children).reduce((acc, s) => acc + (s.totalPrice || 0), 0)}
                                            <img src={rubleIcon} alt="₽" className={styles['ruble-icon']} />
                                        </span>
                                    </div>
                                )}
                            </div>
                    )}
                </div>
                
                <div className={`${styles['summary-row']} ${styles['total']}`}>
                    <span>Итог</span>
                    <div className={styles['total-price']}>
                        <span>{totalPrice}</span>
                        <img src={rubleIcon} alt="₽" className={styles['ruble-icon']} />
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default TripDetailsSidebar;