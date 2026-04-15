import React, { useState, useEffect } from 'react';
import locationIcon from '../../assets/location-icon.svg';
import swapIcon from '../../assets/swap-icon.svg';
import { capitalizeEachWord, fetchSuggestions } from './SearchHero.utils';
import styles from '../../pages/SearchResults/SearchResultsPage.module.scss';

const DirectionInput = ({ fromCity, setFromCity, toCity, setToCity, formLoading }) => {
    const [fromSuggestions, setFromSuggestions] = useState([]);
    const [toSuggestions, setToSuggestions] = useState([]);
    const [showFromSuggestions, setShowFromSuggestions] = useState(false);
    const [showToSuggestions, setShowToSuggestions] = useState(false);
    const [fromLoading, setFromLoading] = useState(false);
    const [toLoading, setToLoading] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (fromCity && fromCity.length >= 2) {
                fetchSuggestions(fromCity, setFromSuggestions, setFromLoading);
            } else {
                setFromSuggestions([]);
            }
        }, 150);
        return () => clearTimeout(timer);
    }, [fromCity]);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (toCity && toCity.length >= 2) {
                fetchSuggestions(toCity, setToSuggestions, setToLoading);
            } else {
                setToSuggestions([]);
            }
        }, 150);
        return () => clearTimeout(timer);
    }, [toCity]);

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

    return (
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

            <button type="button" className={styles['search-filter__swap']} onClick={handleSwap} disabled={formLoading}>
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
    );
};

export default DirectionInput;