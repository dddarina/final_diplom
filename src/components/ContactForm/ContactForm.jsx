import styles from '../../pages/OrderPayment/OrderPayment.module.scss';
import { formatPhone } from '../../utils/orderPaymentUtils';

const ContactForm = ({
    contactLastName,
    setContactLastName,
    contactFirstName,
    setContactFirstName,
    contactPatronymic,
    setContactPatronymic,
    contactPhone,
    setContactPhone,
    contactEmail,
    setContactEmail,
    formLoading,
}) => {
    const handlePhoneChange = (e) => {
        let rawValue = e.target.value;
        if (rawValue === '' || rawValue === '+') {
            setContactPhone('');
            return;
        }
        setContactPhone(formatPhone(rawValue));
    };

    const handlePhoneFocus = () => {
        if (!contactPhone) setContactPhone('+7 ');
    };

    return (
        <div className={styles['payment-block']}>
            <div className={styles['payment-title']}>
                <h2>Персональные данные</h2>
            </div>
            <div className={styles['payment-details']}>
                <div className={styles['contact-row']}>
                    <div className={styles['form-group']}>
                        <label>Фамилия *</label>
                        <input
                            type="text"
                            value={contactLastName}
                            onChange={(e) => setContactLastName(e.target.value)}
                            placeholder="Иванов"
                            required
                            disabled={formLoading}
                        />
                    </div>
                    <div className={styles['form-group']}>
                        <label>Имя *</label>
                        <input
                            type="text"
                            value={contactFirstName}
                            onChange={(e) => setContactFirstName(e.target.value)}
                            placeholder="Иван"
                            required
                            disabled={formLoading}
                        />
                    </div>
                    <div className={styles['form-group']}>
                        <label>Отчество</label>
                        <input
                            type="text"
                            value={contactPatronymic}
                            onChange={(e) => setContactPatronymic(e.target.value)}
                            placeholder="Иванович"
                            disabled={formLoading}
                        />
                    </div>
                </div>

                <div className={styles['contact-row-contacts']}>
                    <h3>Контактный телефон *</h3>
                    <div className={styles['form-group']}>
                        <input
                            type="tel"
                            value={contactPhone}
                            onChange={handlePhoneChange}
                            onFocus={handlePhoneFocus}
                            placeholder="+7 (___) ___-__-__"
                            required
                            disabled={formLoading}
                        />
                    </div>

                    <h3>E-mail</h3>
                    <div className={styles['form-group']}>
                        <input
                            type="email"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            placeholder="inbox@gmail.ru"
                            disabled={formLoading}
                        />
                    </div>
                </div>
                <div className={styles['payment-dashed-divider']} />
            </div>
        </div>
    );
};

export default ContactForm;