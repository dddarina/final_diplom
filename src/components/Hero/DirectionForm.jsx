import locationIcon from '../../assets/location-icon.svg';
import swapIcon from '../../assets/swap-icon.svg';
import styles from './Hero.module.scss';

const DirectionForm = ({
    fromAutocomplete,
    toAutocomplete,
    handleSelectFrom,
    handleSelectTo,
    handleSwap,
    loading,
}) => {
    return (
        <div className={`${styles.row} ${styles.directionRow}`}>
            <div className={styles.inputWrapper}>
                <input
                    type="text"
                    placeholder="Откуда"
                    value={fromAutocomplete.value}
                    onChange={(e) => fromAutocomplete.setValue(e.target.value)}
                    onFocus={() => fromAutocomplete.setShowSuggestions(true)}
                    onBlur={fromAutocomplete.handleBlur}
                    required
                    disabled={loading}
                />
                <img src={locationIcon} alt="" className={styles.icon} />
                {fromAutocomplete.showSuggestions && (fromAutocomplete.suggestions.length > 0 || fromAutocomplete.loading) && (
                    <ul className={styles.suggestions}>
                        {fromAutocomplete.loading && <li className={styles.suggestionLoading}>Загрузка...</li>}
                        {fromAutocomplete.suggestions.map((city) => (
                            <li
                                key={city._id}
                                className={styles.suggestionItem}
                                onMouseDown={() => handleSelectFrom(city.name)}
                            >
                                {city.name}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <button type="button" className={styles.swapButton} onClick={handleSwap} disabled={loading}>
                <img src={swapIcon} alt="Поменять" />
            </button>

            <div className={styles.inputWrapper}>
                <input
                    type="text"
                    placeholder="Куда"
                    value={toAutocomplete.value}
                    onChange={(e) => toAutocomplete.setValue(e.target.value)}
                    onFocus={() => toAutocomplete.setShowSuggestions(true)}
                    onBlur={toAutocomplete.handleBlur}
                    required
                    disabled={loading}
                />
                <img src={locationIcon} alt="" className={styles.icon} />
                {toAutocomplete.showSuggestions && (toAutocomplete.suggestions.length > 0 || toAutocomplete.loading) && (
                    <ul className={styles.suggestions}>
                        {toAutocomplete.loading && <li className={styles.suggestionLoading}>Загрузка...</li>}
                        {toAutocomplete.suggestions.map((city) => (
                            <li
                                key={city._id}
                                className={styles.suggestionItem}
                                onMouseDown={() => handleSelectTo(city.name)}
                            >
                                {city.name}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default DirectionForm;