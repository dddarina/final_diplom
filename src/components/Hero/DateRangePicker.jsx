import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import { registerLocale } from 'react-datepicker';
import ru from 'date-fns/locale/ru';
import 'react-datepicker/dist/react-datepicker.css';
import DateInput from './DateInput';
import { formatDateDisplay } from './heroUtils';
import styles from './Hero.module.scss';

registerLocale('ru', ru);

const DateRangePicker = ({
    dateStart,
    setDateStart,
    dateEnd,
    setDateEnd,
    clearStartDate,
    clearEndDate,
    startInputRef,
    endInputRef,
    loading,
}) => {
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

    const handleCalendarOpen = () => setIsDatePickerOpen(true);
    const handleCalendarClose = () => setIsDatePickerOpen(false);

    const renderCustomHeader = ({
        date,
        decreaseMonth,
        increaseMonth,
        prevMonthButtonDisabled,
        nextMonthButtonDisabled,
    }) => {
        const monthName = date.toLocaleString('ru', { month: 'long' });
        const capitalizedMonth = monthName.charAt(0).toUpperCase() + monthName.slice(1);
        return (
            <div className={styles.customHeader}>
                <button onClick={decreaseMonth} disabled={prevMonthButtonDisabled} className={styles.customNavButton}>
                    ◀
                </button>
                <span className={styles.currentMonth}>{capitalizedMonth}</span>
                <button onClick={increaseMonth} disabled={nextMonthButtonDisabled} className={styles.customNavButton}>
                    ▶
                </button>
            </div>
        );
    };

    return (
        <div
            className={`${styles.row} ${styles.dateRow}`}
            style={{
                gap: isDatePickerOpen ? '22px' : '40px',
                justifyContent: isDatePickerOpen ? 'flex-start' : 'space-between',
            }}
        >
            <div style={{ marginRight: isDatePickerOpen ? '19px' : '0' }}>
                <DatePicker
                    selected={dateStart}
                    onChange={(date) => setDateStart(date)}
                    dateFormat="dd/MM/yy"
                    placeholderText="ДД/ММ/ГГ"
                    customInput={
                        <DateInput
                            placeholder="ДД/ММ/ГГ"
                            value={dateStart ? formatDateDisplay(dateStart) : ''}
                            onClear={clearStartDate}
                            inputRef={startInputRef}
                        />
                    }
                    renderCustomHeader={renderCustomHeader}
                    selectsStart
                    startDate={dateStart}
                    endDate={dateEnd}
                    minDate={new Date()}
                    disabled={loading}
                    required
                    locale="ru"
                    onCalendarOpen={handleCalendarOpen}
                    onCalendarClose={handleCalendarClose}
                />
            </div>
            <div>
                <DatePicker
                    selected={dateEnd}
                    onChange={(date) => setDateEnd(date)}
                    dateFormat="dd/MM/yy"
                    placeholderText="ДД/ММ/ГГ"
                    customInput={
                        <DateInput
                            placeholder="ДД/ММ/ГГ"
                            value={dateEnd ? formatDateDisplay(dateEnd) : ''}
                            onClear={clearEndDate}
                            inputRef={endInputRef}
                        />
                    }
                    renderCustomHeader={renderCustomHeader}
                    selectsEnd
                    startDate={dateStart}
                    endDate={dateEnd}
                    minDate={dateStart || new Date()}
                    disabled={loading}
                    locale="ru"
                    onCalendarOpen={handleCalendarOpen}
                    onCalendarClose={handleCalendarClose}
                />
            </div>
        </div>
    );
};

export default DateRangePicker;