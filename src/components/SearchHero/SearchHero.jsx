
import React, { useState, useEffect, useRef } from 'react';
import Header from '../Header/Header';
import DirectionInput from './DirectionInput';
import DateRangePicker from './DateRangePicker';
import { formatDate, saveToSession, loadFromSession } from './SearchHero.utils';
import styles from '../../pages/SearchResults/SearchResultsPage.module.scss';
import searchBg from '../../assets/search-bg.png';

const SearchHero = ({ fromCity, setFromCity, toCity, setToCity, dateStart, setDateStart, dateEnd, setDateEnd, formLoading, onSubmit }) => {
    const [startDateInput, setStartDateInput] = useState('');
    const [endDateInput, setEndDateInput] = useState('');
    const startInputRef = useRef(null);
    const endInputRef = useRef(null);

    useEffect(() => {
        if (!fromCity) {
            const saved = sessionStorage.getItem('search_fromCity');
            if (saved) setFromCity(saved);
        }
        if (!toCity) {
            const saved = sessionStorage.getItem('search_toCity');
            if (saved) setToCity(saved);
        }
        if (!dateStart) loadFromSession('search_dateStart', setDateStart);
        if (!dateEnd) loadFromSession('search_dateEnd', setDateEnd);
    }, []);

    useEffect(() => { saveToSession('search_fromCity', fromCity); }, [fromCity]);
    useEffect(() => { saveToSession('search_toCity', toCity); }, [toCity]);
    useEffect(() => { saveToSession('search_dateStart', dateStart?.toISOString()); }, [dateStart]);
    useEffect(() => { saveToSession('search_dateEnd', dateEnd?.toISOString()); }, [dateEnd]);

    useEffect(() => { setStartDateInput(dateStart ? formatDate(dateStart) : ''); }, [dateStart]);
    useEffect(() => { setEndDateInput(dateEnd ? formatDate(dateEnd) : ''); }, [dateEnd]);

    return (
        <div className={styles['search-hero']} style={{ backgroundImage: `url(${searchBg})` }}>
            <Header />
            <div className={styles['search-filter']}>
                <form onSubmit={onSubmit}>
                    <div className={styles['search-filter__titles']}>
                        <div className={styles['search-filter__title-left']}>Направление</div>
                        <div className={styles['search-filter__title-right']}>Дата</div>
                    </div>

                    <div className={styles['search-filter__inputs']}>
                        <DirectionInput
                            fromCity={fromCity}
                            setFromCity={setFromCity}
                            toCity={toCity}
                            setToCity={setToCity}
                            formLoading={formLoading}
                        />

                        <DateRangePicker
                            dateStart={dateStart}
                            setDateStart={setDateStart}
                            dateEnd={dateEnd}
                            setDateEnd={setDateEnd}
                            startDateInput={startDateInput}
                            setStartDateInput={setStartDateInput}
                            endDateInput={endDateInput}
                            setEndDateInput={setEndDateInput}
                            startInputRef={startInputRef}
                            endInputRef={endInputRef}
                            formLoading={formLoading}
                        />
                    </div>

                    <div className={styles['search-filter__submit-wrapper']}>
                        <button type="submit" className={styles['search-filter__submit']} disabled={formLoading}>
                            Найти билеты
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SearchHero;