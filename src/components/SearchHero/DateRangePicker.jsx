import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import DateInput from './DateInput';
import { formatDate } from './SearchHero.utils';
import styles from '../../pages/SearchResults/SearchResultsPage.module.scss';

const DateRangePicker = ({
    dateStart,
    setDateStart,
    dateEnd,
    setDateEnd,
    startDateInput,
    setStartDateInput,
    endDateInput,
    setEndDateInput,
    startInputRef,
    endInputRef,
    formLoading,
}) => {
    const clearStartDate = () => {
        setDateStart(null);
        setStartDateInput('');
        if (startInputRef.current) startInputRef.current.focus();
    };

    const clearEndDate = () => {
        setDateEnd(null);
        setEndDateInput('');
        if (endInputRef.current) endInputRef.current.focus();
    };

    const renderCustomHeader = ({ date, decreaseMonth, increaseMonth, prevMonthButtonDisabled, nextMonthButtonDisabled }) => {
        const monthName = date.toLocaleString('ru', { month: 'long' });
        const capitalizedMonth = monthName.charAt(0).toUpperCase() + monthName.slice(1);
        return (
            <div className={styles['custom-header']}>
                <button type="button" onClick={decreaseMonth} disabled={prevMonthButtonDisabled} className={styles['custom-nav-button']}>
                    ◀
                </button>
                <span className={styles['current-month']}>{capitalizedMonth}</span>
                <button type="button" onClick={increaseMonth} disabled={nextMonthButtonDisabled} className={styles['custom-nav-button']}>
                    ▶
                </button>
            </div>
        );
    };

    return (
        <div className={styles['search-filter__inputs-right']} style={{ display: 'flex', gap: '28px', width: '683px', flexShrink: 0 }}>
            <div style={{ width: '325px', flexShrink: 0 }}>
                <DatePicker
                    selected={dateStart}
                    onChange={(date) => {
                        setDateStart(date);
                        setStartDateInput(date ? formatDate(date) : '');
                    }}
                    dateFormat="dd/MM/yy"
                    placeholderText="ДД/ММ/ГГ"
                    customInput={
                        <DateInput
                            placeholder="ДД/ММ/ГГ"
                            value={startDateInput}
                            onClear={clearStartDate}
                            inputRef={startInputRef}
                            disabled={formLoading}
                        />
                    }
                    selectsStart
                    startDate={dateStart}
                    endDate={dateEnd}
                    renderCustomHeader={renderCustomHeader}
                    minDate={new Date()}
                    disabled={formLoading}
                    required
                    locale="ru"
                />
            </div>
            <div style={{ width: '325px', flexShrink: 0 }}>
                <DatePicker
                    selected={dateEnd}
                    onChange={(date) => {
                        setDateEnd(date);
                        setEndDateInput(date ? formatDate(date) : '');
                    }}
                    dateFormat="dd/MM/yy"
                    placeholderText="ДД/ММ/ГГ"
                    customInput={
                        <DateInput
                            placeholder="ДД/ММ/ГГ"
                            value={endDateInput}
                            onClear={clearEndDate}
                            inputRef={endInputRef}
                            disabled={formLoading}
                        />
                    }
                    selectsEnd
                    startDate={dateStart}
                    renderCustomHeader={renderCustomHeader}
                    endDate={dateEnd}
                    minDate={dateStart || new Date()}
                    disabled={formLoading}
                    locale="ru"
                />
            </div>
        </div>
    );
};

export default DateRangePicker;