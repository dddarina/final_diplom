import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import styles from '../../pages/SearchResults/SearchResultsPage.module.scss';
import locationIcon from '../../assets/location-icon.svg';
import calendarIcon from '../../assets/calendar-icon.svg';
import swapIcon from '../../assets/swap-icon.svg';
import searchBg from '../../assets/search-bg.png';
import Header from '../Header/Header';

const API_BASE_URL = 'https://students.netoservices.ru/fe-diplom';

const SearchHero = ({
    fromCity,
    setFromCity,
    toCity,
    setToCity,
    dateStart,
    setDateStart,
    dateEnd,
    setDateEnd,
    formLoading,
    onSubmit,
}) => {
    const [searchParams] = useSearchParams();

    const [fromSuggestions, setFromSuggestions] = useState([]);
    const [toSuggestions, setToSuggestions] = useState([]);
    const [showFromSuggestions, setShowFromSuggestions] = useState(false);
    const [showToSuggestions, setShowToSuggestions] = useState(false);
    const [fromLoadingSuggestions, setFromLoadingSuggestions] = useState(false);
    const [toLoadingSuggestions, setToLoadingSuggestions] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (fromCity.length >= 2) {
                fetchSuggestions(fromCity, setFromSuggestions, setFromLoadingSuggestions);
            } else {
                setFromSuggestions([]);
            }
        }, 150);
        return () => clearTimeout(timer);
    }, [fromCity]);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (toCity.length >= 2) {
                fetchSuggestions(toCity, setToSuggestions, setToLoadingSuggestions);
            } else {
                setToSuggestions([]);
            }
        }, 150);
        return () => clearTimeout(timer);
    }, [toCity]);

    const fetchSuggestions = async (query, setSuggestions, setLoading) => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/routes/cities?name=${encodeURIComponent(query)}`);
            const data = await response.json();
            setSuggestions(data || []);
        } catch (error) {
            console.error('Ошибка загрузки городов:', error);
        } finally {
            setLoading(false);
        }
    };

    const capitalizeEachWord = (str) => {
        if (!str) return '';
        return str.split(' ').map(word => {
            if (word.length === 0) return word;
            return word.toUpperCase();
        }).join(' ');
    };

    const handleFromCityChange = (e) => {
        setFromCity(capitalizeEachWord(e.target.value));
    };

    const handleToCityChange = (e) => {
        setToCity(capitalizeEachWord(e.target.value));
    };

    const handleSelectFrom = (city) => {
        setFromCity(capitalizeEachWord(city.name));
        setFromSuggestions([]);
        setShowFromSuggestions(false);
    };

    const handleSelectTo = (city) => {
        setToCity(capitalizeEachWord(city.name));
        setToSuggestions([]);
        setShowToSuggestions(false);
    };

    const handleSwap = () => {
        setFromCity(toCity);
        setToCity(fromCity);
    };

    const CustomDateInput = ({ value, onClick, placeholder }) => (
        <div className={styles['search-filter__field']} onClick={onClick}>
            <input
                type="text"
                value={value}
                placeholder={placeholder}
                readOnly
                disabled={formLoading}
            />
            <img src={calendarIcon} alt="" className={styles.icon} />
        </div>
    );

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
                        <div className={styles['search-filter__inputs-left']}>
                            <div className={styles['search-filter__field-wrapper']}>
                                <div className={styles['search-filter__field']}>
                                    <input
                                        type="text"
                                        placeholder="Откуда"
                                        value={fromCity}
                                        onChange={handleFromCityChange}
                                        onFocus={() => setShowFromSuggestions(true)}
                                        onBlur={() => setTimeout(() => setShowFromSuggestions(false), 200)}
                                        required
                                        disabled={formLoading}
                                    />
                                    <img src={locationIcon} alt="" className={styles.icon} />
                                </div>
                                {showFromSuggestions && fromSuggestions.length > 0 && (
                                    <ul className={styles['suggestions-list']}>
                                        {fromSuggestions.map(city => (
                                            <li key={city._id} onMouseDown={() => handleSelectFrom(city)}>
                                                {capitalizeEachWord(city.name)}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            <button
                                type="button"
                                className={styles['search-filter__swap']}
                                onClick={handleSwap}
                                disabled={formLoading}
                            >
                                <img src={swapIcon} alt="Поменять" />
                            </button>

                            <div className={styles['search-filter__field-wrapper']}>
                                <div className={styles['search-filter__field']}>
                                    <input
                                        type="text"
                                        placeholder="Куда"
                                        value={toCity}
                                        onChange={handleToCityChange}
                                        onFocus={() => setShowToSuggestions(true)}
                                        onBlur={() => setTimeout(() => setShowToSuggestions(false), 200)}
                                        required
                                        disabled={formLoading}
                                    />
                                    <img src={locationIcon} alt="" className={styles.icon} />
                                </div>
                                {showToSuggestions && toSuggestions.length > 0 && (
                                    <ul className={styles['suggestions-list']}>
                                        {toSuggestions.map(city => (
                                            <li key={city._id} onMouseDown={() => handleSelectTo(city)}>
                                                {capitalizeEachWord(city.name)}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>

                        <div className={styles['search-filter__inputs-right']}>
                            <DatePicker
                                selected={dateStart}
                                onChange={setDateStart}
                                dateFormat="dd/MM/yy"
                                placeholderText="ДД/ММ/ГГ"
                                customInput={<CustomDateInput placeholder="ДД/ММ/ГГ" />}
                                selectsStart
                                startDate={dateStart}
                                endDate={dateEnd}
                                minDate={new Date()}
                                disabled={formLoading}
                                required
                                locale="ru"
                            />
                            <DatePicker
                                selected={dateEnd}
                                onChange={setDateEnd}
                                dateFormat="dd/MM/yy"
                                placeholderText="ДД/ММ/ГГ"
                                customInput={<CustomDateInput placeholder="ДД/ММ/ГГ" />}
                                selectsEnd
                                startDate={dateStart}
                                endDate={dateEnd}
                                minDate={dateStart || new Date()}
                                disabled={formLoading}
                                locale="ru"
                            />
                        </div>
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