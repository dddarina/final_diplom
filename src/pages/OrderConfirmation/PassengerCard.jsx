import personIcon from '../../assets/pers.svg';
import rubleIcon from '../../assets/ruble-sign.svg';
import styles from './OrderConfirmation.module.scss';

const PassengerCard = ({ passenger, onEdit }) => {
    let passengerTypeText = '';
    if (passenger.type === 'adult') passengerTypeText = 'Взрослый';
    else if (passenger.type === 'child') passengerTypeText = 'Детский';
    else if (passenger.type === 'infant') passengerTypeText = 'Младенец';

    const genderText = passenger.gender === 'male' ? 'М' : 'Ж';

    return (
        <div className={styles['passenger-item']}>
            <div className={styles['passenger']}>
                <img src={personIcon} alt="Пассажир" className={styles['passenger-icon']} />
                <span className={styles['passenger-type']}>{passengerTypeText}</span>
            </div>
            <div className={styles['passenger-info']}>
                <div className={styles['passenger-name']}>
                    {passenger.lastName} {passenger.firstName} {passenger.patronymic}
                </div>
                <div className={styles['passenger-details']}>
                    <span>Пол: {genderText}</span>
                    <span>Дата рождения: {passenger.birthday}</span>
                    <span>{passenger.documentType} {passenger.documentData}</span>
                </div>
            </div>
            <div className={styles['passenger-group']}>
                <div className={styles['passenger-price']}>
                    <span className={styles['price-total']}>Всего</span>
                    <div className={styles['price-row']}>
                        <span className={styles['price-value']}>{passenger.seat?.totalPrice || 0}</span>
                        <img src={rubleIcon} alt="₽" className={styles['ruble-icon']} />
                    </div>
                </div>
                <button className={styles['edit-button']} onClick={onEdit}>Изменить</button>
            </div>
        </div>
    );
};

export default PassengerCard;