import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker, { registerLocale } from 'react-datepicker'; 
import ru from 'date-fns/locale/ru'; 
import 'react-datepicker/dist/react-datepicker.css';
import styles from './Hero.module.scss';

import locationIcon from '../../assets/location-icon.svg';
import calendarIcon from '../../assets/calendar-icon.svg';
import swapIcon from '../../assets/swap-icon.svg';
registerLocale('ru', ru);
const API_BASE_URL = 'https://students.netoservices.ru/fe-diplom';

const Hero = () => {
    const navigate = useNavigate();
    const [fromCity, setFromCity] = useState('');
    const [toCity, setToCity] = useState('');
    const [dateStart, setDateStart] = useState(null);
    const [dateEnd, setDateEnd] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSwap = () => {
        setFromCity(toCity);
        setToCity(fromCity);
    };

    const formatDateForApi = (date) => {
        if (!date) return '';
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!fromCity || !toCity || !dateStart) return;

        setLoading(true);
        try {
            const fromResponse = await fetch(`${API_BASE_URL}/routes/cities?name=${encodeURIComponent(fromCity)}`);
            const fromData = await fromResponse.json();
            if (!fromData.length) throw new Error('Город отправления не найден');
            const fromCityId = fromData[0]._id;

            const toResponse = await fetch(`${API_BASE_URL}/routes/cities?name=${encodeURIComponent(toCity)}`);
            const toData = await toResponse.json();
            if (!toData.length) throw new Error('Город назначения не найден');
            const toCityId = toData[0]._id;

            const params = new URLSearchParams({
                from_city_id: fromCityId,
                to_city_id: toCityId,
                date_start: formatDateForApi(dateStart), 
            });
            if (dateEnd) params.append('date_end', formatDateForApi(dateEnd));

            navigate(`/search?${params}`);
        } catch (error) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    const CustomDateInput = ({ value, onClick, placeholder }) => (
        <div className={styles.inputWrapper} onClick={onClick}>
            <input
                type="text"
                value={value}
                placeholder={placeholder}
                readOnly
                className={styles.input} 
                disabled={loading}
            />
            <img src={calendarIcon} alt="" className={styles.icon} />
        </div>
    );

    return (
        <section className={styles.hero}>
            <div className="container">
                <div className={styles.inner}>
                    <h1 className={styles.title}>
                        Вся жизнь - <strong>путешествие!</strong>
                    </h1>
                    <div className={styles.formWrapper}>
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <h2>Направление</h2>
                            <div className={styles.row}>
                                <div className={styles.inputWrapper}>
                                    <input
                                        type="text"
                                        placeholder="Откуда"
                                        value={fromCity}
                                        onChange={(e) => setFromCity(e.target.value)}
                                        required
                                        disabled={loading}
                                    />
                                    <img src={locationIcon} alt="" className={styles.icon} />
                                </div>
                                <button
                                    type="button"
                                    className={styles.swapButton}
                                    onClick={handleSwap}
                                    disabled={loading}
                                >
                                    <img src={swapIcon} alt="Поменять" />
                                </button>
                                <div className={styles.inputWrapper}>
                                    <input
                                        type="text"
                                        placeholder="Куда"
                                        value={toCity}
                                        onChange={(e) => setToCity(e.target.value)}
                                        required
                                        disabled={loading}
                                    />
                                    <img src={locationIcon} alt="" className={styles.icon} />
                                </div>
                            </div>

                            <h2>Дата</h2>
                            <div className={styles.row}>
                                <DatePicker
                                    selected={dateStart}
                                    onChange={(date) => setDateStart(date)}
                                    dateFormat="dd/MM/yy"
                                    placeholderText="ДД/ММ/ГГ"
                                    customInput={<CustomDateInput placeholder="ДД/ММ/ГГ" />}
                                    selectsStart
                                    startDate={dateStart}
                                    endDate={dateEnd}
                                    minDate={new Date()}
                                    disabled={loading}
                                    required
                                    locale="ru"               
                                />
                                <DatePicker
                                    selected={dateEnd}
                                    onChange={(date) => setDateEnd(date)}
                                    dateFormat="dd/MM/yy"
                                    placeholderText="ДД/ММ/ГГ"
                                    customInput={<CustomDateInput placeholder="ДД/ММ/ГГ" />}
                                    selectsEnd
                                    startDate={dateStart}
                                    endDate={dateEnd}
                                    minDate={dateStart || new Date()}
                                    disabled={loading}
                                    locale="ru"                
                                />
                            </div>

                            <button type="submit" className={styles.submitButton} disabled={loading}>
                                Найти билеты
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <div className={styles.progressBar}>
                <div className={styles.progressFill}></div>
            </div>
        </section>
    );
};

export default Hero;