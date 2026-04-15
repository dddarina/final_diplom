import calendarIcon from '../../assets/calendar-icon.svg';
import styles from '../../pages/SearchResults/SearchResultsPage.module.scss';

const DateInput = ({ value, onClick, placeholder, onClear, inputRef, disabled }) => (
    <div className={styles['search-filter__field']} style={{ position: 'relative' }}>
        <input
            ref={inputRef}
            type="text"
            value={value}
            placeholder={placeholder}
            readOnly
            onClick={onClick}
            disabled={disabled}
        />
        <img src={calendarIcon} alt="" className={styles.icon} onClick={onClick} style={{ cursor: 'pointer' }} />
        {value && (
            <button
                type="button"
                onClick={onClear}
                style={{
                    position: 'absolute',
                    right: '45px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '16px',
                    color: '#928F94',
                    padding: '0 5px',
                }}
            >
                ✕
            </button>
        )}
    </div>
);

export default DateInput;