import styles from '../../pages/OrderPayment/OrderPayment.module.scss';

const PaymentMethod = ({ selectedPayment, setSelectedPayment }) => {
    return (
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
    );
};

export default PaymentMethod;