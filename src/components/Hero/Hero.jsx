import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import useCityAutocomplete from '../../hooks/useCityAutocomplete';
import DirectionForm from './DirectionForm';
import DateRangePicker from './DateRangePicker';
import { formatDateForApi } from './heroUtils';
import styles from './Hero.module.scss';

const API_BASE_URL = 'https://students.netoservices.ru/fe-diplom';

const Hero = () => {
    const navigate = useNavigate();
    const fromAutocomplete = useCityAutocomplete('');
    const toAutocomplete = useCityAutocomplete('');
    const [dateStart, setDateStart] = useState(null);
    const [dateEnd, setDateEnd] = useState(null);
    const [loading, setLoading] = useState(false);
    const startInputRef = useRef(null);
    const endInputRef = useRef(null);

    const handleSelectFrom = (cityName) => {
        if (toAutocomplete.value && cityName === toAutocomplete.value) {
            alert('Город отправления не может совпадать с городом назначения');
            return;
        }
        fromAutocomplete.handleSelect(cityName);
    };

    const handleSelectTo = (cityName) => {
        if (fromAutocomplete.value && cityName === fromAutocomplete.value) {
            alert('Город назначения не может совпадать с городом отправления');
            return;
        }
        toAutocomplete.handleSelect(cityName);
    };

    const handleSwap = () => {
        const fromValue = fromAutocomplete.value;
        const toValue = toAutocomplete.value;
        if (fromValue === toValue) return;
        fromAutocomplete.setValue(toValue);
        toAutocomplete.setValue(fromValue);
    };

    const clearStartDate = () => {
        setDateStart(null);
        if (startInputRef.current) startInputRef.current.focus();
    };

    const clearEndDate = () => {
        setDateEnd(null);
        if (endInputRef.current) endInputRef.current.focus();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!fromAutocomplete.value || !toAutocomplete.value || !dateStart) return;

        if (fromAutocomplete.value === toAutocomplete.value) {
            alert('Город отправления и город назначения не могут совпадать');
            return;
        }

        setLoading(true);
        try {
            const fromResponse = await fetch(`${API_BASE_URL}/routes/cities?name=${encodeURIComponent(fromAutocomplete.value)}`);
            const fromData = await fromResponse.json();
            if (!fromData.length) throw new Error('Город отправления не найден');
            const fromCityId = fromData[0]._id;

            const toResponse = await fetch(`${API_BASE_URL}/routes/cities?name=${encodeURIComponent(toAutocomplete.value)}`);
            const toData = await toResponse.json();
            if (!toData.length) throw new Error('Город назначения не найден');
            const toCityId = toData[0]._id;

            const params = new URLSearchParams({
                from_city_id: fromCityId,
                to_city_id: toCityId,
                from_city_name: fromAutocomplete.value,
                to_city_name: toAutocomplete.value,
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
                            <DirectionForm
                                fromAutocomplete={fromAutocomplete}
                                toAutocomplete={toAutocomplete}
                                handleSelectFrom={handleSelectFrom}
                                handleSelectTo={handleSelectTo}
                                handleSwap={handleSwap}
                                loading={loading}
                            />

                            <h2>Дата</h2>
                            <DateRangePicker
                                dateStart={dateStart}
                                setDateStart={setDateStart}
                                dateEnd={dateEnd}
                                setDateEnd={setDateEnd}
                                clearStartDate={clearStartDate}
                                clearEndDate={clearEndDate}
                                startInputRef={startInputRef}
                                endInputRef={endInputRef}
                                loading={loading}
                            />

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