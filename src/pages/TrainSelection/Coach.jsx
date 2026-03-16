import styles from './TrainSelection.module.scss';
import { extractWagonNumber, pluralizePeople } from './utils';
import { SERVICE_PRICES } from './constants';
import coffeeIcon from '../../assets/coffee-icon.svg';
import wifiIcon from '../../assets/wifi-icon.svg';
import acIcon from '../../assets/ac-icon.svg';
import rubleIcon from '../../assets/ruble-sign.svg';
import linensIcon from '../../assets/linens-icon.svg';

const Coach = ({
    directionId,
    carriage,
    seats,
    selectedSeats,
    services,
    onSeatClick,
    wagonServices,
    onToggleWagonService,
    totalOccupiedSeats
}) => {
    const wagonServiceState = wagonServices[carriage._id] || {
        wifi: false,
        conditioner: false,
        meal: false,
        linens: false
    };

    const isSeatSelected = (seatIndex) =>
        selectedSeats.some(
            s => s.directionId === directionId && s.carriageId === carriage._id && s.seatIndex === seatIndex
        );

    const getSeatKey = (seatIndex) => `${directionId}-${carriage._id}-${seatIndex}`;

    const totalSeats = seats.length;
    const topSeats = Math.floor(totalSeats / 2);
    const bottomSeats = totalSeats - topSeats;

    const wagonSelectedSeats = selectedSeats.filter(
        seat => seat.carriageId === carriage._id && seat.directionId === directionId
    );

    const wagonTotal = (() => {
        let total = wagonSelectedSeats.reduce((sum, seat) => {
            let seatTotal = seat.basePrice;
            const seatServices = services[seat.key];
            if (seatServices) {
                if (seatServices.linens && !carriage.is_linens_included) {
                    seatTotal += carriage.linens_price || 0;
                }
                if (seatServices.wifi) {
                    seatTotal += carriage.wifi_price || 0;
                }
            }
            return sum + seatTotal;
        }, 0);

        if (wagonServiceState.wifi) total += carriage.wifi_price || 0;
        if (wagonServiceState.conditioner) total += SERVICE_PRICES.conditioner;
        if (wagonServiceState.meal) total += SERVICE_PRICES.meal;
        if (wagonServiceState.linens && !carriage.is_linens_included) total += carriage.linens_price || 0;

        return total;
    })();

    const hasWifi = carriage.have_wifi === true;
    const hasConditioner = carriage.have_air_conditioning === true;
    const hasMeal = true;
    const hasLinens = carriage.linens_price !== undefined;
    const linensIncluded = carriage.is_linens_included === true;

    const getServiceClass = (serviceName, isPresent) => {
        if (!isPresent) return styles['service-disabled'];
        if (serviceName === 'linens' && linensIncluded) return styles['service-included'];
        if (wagonServiceState[serviceName]) return styles['active-service'];
        return '';
    };

    const handleServiceIconClick = (serviceName, isPresent) => {
        if (!isPresent) return;
        if (serviceName === 'linens' && linensIncluded) return;
        onToggleWagonService(carriage._id, serviceName);
    };

    return (
        <div className={styles['coach-card']}>
            <div className={styles['coach-header']}>
                <div className={styles['coach-number-box']}>
                    <h3 className={styles['coach-number']}>{extractWagonNumber(carriage.name)}</h3>
                    <span className={styles['coach-number_span']}>вагон</span>
                </div>

                <div className={styles['coach-columns']}>
                    <div className={styles['coach-col']}>
                        <div className={styles['coach-col-title']}>Места <span className={styles['coach-col-value_total']}>{totalSeats}</span></div>
                        <div className={styles['coach-col-sub']}>Верхние <span className={styles['coach-col-value']}>{topSeats}</span></div>
                        <div className={styles['coach-col-sub']}>Нижние <span className={styles['coach-col-value']}>{bottomSeats}</span></div>
                    </div>

                    <div className={styles['coach-col']}>
                        <div className={styles['coach-col-title']}>Стоимость</div>
                        <div className={styles['price-row']}>
                            {carriage.top_price ? (
                                <>
                                    <span>{carriage.top_price}</span>
                                    <img src={rubleIcon} alt="₽" className={styles['ruble-icon']} />
                                </>
                            ) : '—'}
                        </div>
                        <div className={styles['price-row']}>
                            {carriage.bottom_price ? (
                                <>
                                    <span>{carriage.bottom_price}</span>
                                    <img src={rubleIcon} alt="₽" className={styles['ruble-icon']} />
                                </>
                            ) : '—'}
                        </div>
                    </div>

                    <div className={styles['coach-col']}>
                        <div className={styles['coach-col-title']}>Обслуживание ФПК</div>
                        <div className={styles['coach-services-icons']}>
                            <img
                                src={acIcon}
                                alt="Кондиционер"
                                className={`${styles['service-icon']} ${getServiceClass('conditioner', hasConditioner)}`}
                                onClick={() => handleServiceIconClick('conditioner', hasConditioner)}
                            />
                            <img
                                src={wifiIcon}
                                alt="Wi-Fi"
                                className={`${styles['service-icon']} ${getServiceClass('wifi', hasWifi)}`}
                                onClick={() => handleServiceIconClick('wifi', hasWifi)}
                            />
                            <img
                                src={linensIcon}
                                alt="Бельё"
                                className={`${styles['service-icon']} ${getServiceClass('linens', hasLinens)}`}
                                onClick={() => handleServiceIconClick('linens', hasLinens)}
                            />
                            <img
                                src={coffeeIcon}
                                alt="Питание"
                                className={`${styles['service-icon']} ${getServiceClass('meal', hasMeal)}`}
                                onClick={() => handleServiceIconClick('meal', hasMeal)}
                            />
                        </div>
                        <div className={styles['people-choosing']}>
                            <span>{totalOccupiedSeats} {pluralizePeople(totalOccupiedSeats)} выбирают места в этом поезде</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles['coach-details']}>
                <div className={styles['seats-grid']}>
                    {seats.map(seat => (
                        <button
                            key={seat.index}
                            className={`${styles['seat']} ${seat.available ? styles['available'] : styles['booked']} ${isSeatSelected(seat.index) ? styles['selected'] : ''}`}
                            disabled={!seat.available}
                            onClick={() => onSeatClick(directionId, carriage, seat)}
                        >
                            {seat.index}
                        </button>
                    ))}
                </div>
                {wagonSelectedSeats.length > 0 && (
                    <div className={styles['coach-total-price']}>
                        <span className={styles['total-price-value']}>{wagonTotal}</span>
                        <img src={rubleIcon} alt="₽" className={styles['ruble-icon']} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default Coach;