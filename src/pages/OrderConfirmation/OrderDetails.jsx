import TrainCard from '../SearchResults/TrainCard';
import PassengerList from './PassengerList';
import styles from './OrderConfirmation.module.scss';

const OrderDetails = ({
    departureInfo,
    arrivalInfo,
    passengersData,
    paymentMethod,
    onEditTrain,
    onEditPassengers,
    onEditPayment,
}) => {
    return (
        <>
            <div className={styles['main-content']}>
                <div className={styles['block']}>
                    <div className={styles['block-header']}>
                        <h3 className={styles['block-title']}>Поезд</h3>
                    </div>
                    <TrainCard
                        train={{ departure: departureInfo, arrival: arrivalInfo }}
                        noMargin={true}
                        noAmenitiesMargin={true}
                        buttonText="Изменить"
                        onButtonClick={onEditTrain}
                        customButtonClass={styles.select_seats}
                    />
                </div>
            </div>

            <div className={styles['main-content']}>
                <div className={styles['block']}>
                    <div className={styles['block-header']}>
                        <h3 className={styles['block-title']}>Пассажиры</h3>
                    </div>
                    <PassengerList passengersData={passengersData} onEdit={onEditPassengers} />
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
                            <button className={styles['edit-button']} onClick={onEditPayment}>Изменить</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default OrderDetails;