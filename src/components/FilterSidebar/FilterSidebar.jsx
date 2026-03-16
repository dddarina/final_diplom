import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import ru from 'date-fns/locale/ru';
import styles from './FilterSidebar.module.scss';
import coupeIcon from '../../assets/coupe.svg';
import sitIcon from '../../assets/sit-icon.svg';
import wifiIcon from '../../assets/wifi-icon.svg';
import expressIcon from '../../assets/express-icon.svg';
import arrowIcon from '../../assets/arrow-card.svg';
import calendarIcon from '../../assets/calendar-icon.svg';
import plusIcon from '../../assets/plus.svg';
import minusIcon from '../../assets/minus.svg';
import placecardIcon from '../../assets/placecard.svg';
import starIcon from '../../assets/star.svg';
const RangeSlider = ({
    min, max, step, values, onChange,
    formatValue = (v) => v,
    showTopLabels = true,
    showBottomValues = true,
    trackClassName = '',
    thumbClassName = '',
    minGap = step
}) => {
    const handleLeftChange = (e) => {
        const newLeft = Number(e.target.value);
        const clampedLeft = Math.min(newLeft, values[1] - minGap);
        onChange([clampedLeft, values[1]]);
    };

    const handleRightChange = (e) => {
        const newRight = Number(e.target.value);
        const clampedRight = Math.max(newRight, values[0] + minGap);
        onChange([values[0], clampedRight]);
    };

    const leftPercent = Math.max(0, Math.min(100, ((values[0] - min) / (max - min)) * 100));
    const rightPercent = Math.max(0, Math.min(100, ((values[1] - min) / (max - min)) * 100));
    const widthPercent = Math.max(0, rightPercent - leftPercent);
    return (
        <div className={styles.range_slider}>
            {showTopLabels && (
                <div className={styles.range_labels}>
                    <span>от</span>
                    <span>до</span>
                </div>
            )}
            <div className={`${styles.range_track} ${trackClassName}`}>
                <div
                    className={styles.range_fill}
                    style={{
                        left: `${leftPercent}%`,
                        width: `${widthPercent}%`,
                    }}
                />
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={values[0]}
                    onChange={handleLeftChange}
                    className={`${styles.range_input} ${thumbClassName}`}
                />
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={values[1]}
                    onChange={handleRightChange}
                    className={`${styles.range_input} ${thumbClassName}`}
                />
            </div>
            {showBottomValues && (
                <div className={styles.range_values}>
                    <span>{formatValue(values[0])}</span>
                    <span>{formatValue((values[0] + values[1]) / 2)}</span>
                    <span>{formatValue(values[1])}</span>
                </div>
            )}
        </div>
    );
};
const TimeRangeSlider = ({ values, onChange }) => {
    const formatTime = (val) => {
        const hours = Math.floor(val);
        const minutes = (val % 1) * 60;
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    };

    return (
        <RangeSlider
            min={0}
            max={24}
            step={0.5}
            values={values}
            onChange={onChange}
            formatValue={formatTime}
            showTopLabels={false}
            showBottomValues={true}
            trackClassName={styles.range_track_time}
            thumbClassName={styles.range_input_time}
            minGap={1.0} 
        />
    );
};
const FilterSidebar = ({ filters, setFilters, startDate, endDate, onStartDateChange, onEndDateChange }) => {
    const [searchParams] = useSearchParams();

    const [showTimeThere, setShowTimeThere] = useState(false);
    const [showTimeBack, setShowTimeBack] = useState(false);

    const handlePriceChange = (newRange) => {
        setFilters(prev => ({ ...prev, priceRange: newRange }));
    };

    const handleTimeThereChange = (type, newRange) => {
        setFilters(prev => ({
            ...prev,
            timeThere: { ...prev.timeThere, [type]: newRange }
        }));
    };

    const handleTimeBackChange = (type, newRange) => {
        setFilters(prev => ({
            ...prev,
            timeBack: { ...prev.timeBack, [type]: newRange }
        }));
    };

    const handleToggle = (key) => {
        setFilters(prev => ({
            ...prev,
            seatTypes: { ...prev.seatTypes, [key]: !prev.seatTypes[key] }
        }));
    };

    const CustomDateInput = ({ value, onClick }) => (
        <div className={styles.date_field} onClick={onClick}>
            <input
                type="text"
                value={value}
                readOnly
                className={styles.date_input}
            />
            <img src={calendarIcon} alt="календарь" className={styles.calendar_icon} />
        </div>
    );

    return (
        <aside className={styles.filter_sidebar}>
            <div className={styles.filter_section}>
                <div className={styles.filter_section__date}>
                    <h3 className={styles.filter_section_title}>Дата поездки</h3>
                    <DatePicker
                        selected={startDate}
                        onChange={onStartDateChange}
                        dateFormat="dd/MM/yy"
                        placeholderText="ДД/ММ/ГГ"
                        customInput={<CustomDateInput />}
                        locale="ru"
                        minDate={new Date()}
                    />

                    <h3 className={styles.filter_section_title}>Дата возвращения</h3>
                    <DatePicker
                        selected={endDate}
                        onChange={onEndDateChange}
                        dateFormat="dd/MM/yy"
                        placeholderText="ДД/ММ/ГГ"
                        customInput={<CustomDateInput />}
                        locale="ru"
                        minDate={startDate || new Date()}
                    />
                </div>
            </div>

            <div className={styles.filter_section}>
                <div className={styles.toggle_list}>
                    <ToggleItem
                        label="Купе"
                        icon={coupeIcon}
                        checked={filters.seatTypes.coupe}
                        onChange={() => handleToggle('coupe')}
                    />
                    <ToggleItem
                        label="Плацкарт"
                        icon={placecardIcon}
                        checked={filters.seatTypes.platzkart}
                        onChange={() => handleToggle('platzkart')}
                    />
                    <ToggleItem
                        label="Сидячий"
                        icon={sitIcon}
                        checked={filters.seatTypes.seated}
                        onChange={() => handleToggle('seated')}
                    />
                    <ToggleItem
                        label="Люкс"
                        icon={starIcon}
                        checked={filters.seatTypes.lux}
                        onChange={() => handleToggle('lux')}
                    />
                    <ToggleItem
                        label="Wi-Fi"
                        icon={wifiIcon}
                        checked={filters.seatTypes.wifi}
                        onChange={() => handleToggle('wifi')}
                    />
                    <ToggleItem
                        label="Экспресс"
                        icon={expressIcon}
                        checked={filters.seatTypes.express}
                        onChange={() => handleToggle('express')}
                    />
                </div>
            </div>
            <div className={styles.filter_section}>
                <div className={styles.filter_section_price}>
                    <h3 className={styles.filter_section_title}>Стоимость</h3>
                    <div className={styles.price_slider_container}>
                        <RangeSlider
                            min={1920}
                            max={7000}
                            step={10}
                            values={filters.priceRange}
                            onChange={handlePriceChange}
                            formatValue={(v) => v.toLocaleString()}
                            showTopLabels={true}
                            showBottomValues={true}
                        />
                    </div>
                </div>
            </div>

            <div className={styles.price_direction}>
                <div className={styles.direction_header}>
                    <div className={styles.direction_label}>
                        <div className={styles.direction_icon_wrapper}>
                            <img src={arrowIcon} alt="туда" />
                        </div>
                        <span>Туда</span>
                    </div>
                    <button
                        className={styles.expand_btn}
                        onClick={() => setShowTimeThere(!showTimeThere)}
                    >
                        <img src={showTimeThere ? minusIcon : plusIcon} alt="toggle" />
                    </button>
                </div>
                {showTimeThere && (
                    <div className={styles.time_blocks}>
                        <div className={styles.time_block}>
                            <span className={styles.time_label}>Время отбытия</span>
                            <TimeRangeSlider
                                values={filters.timeThere.departure}
                                onChange={(newRange) => handleTimeThereChange('departure', newRange)}
                            />
                        </div>
                        <div className={styles.time_block}>
                            <span className={styles.time_label}>Время прибытия</span>
                            <TimeRangeSlider
                                values={filters.timeThere.arrival}
                                onChange={(newRange) => handleTimeThereChange('arrival', newRange)}
                            />
                        </div>
                    </div>
                )}
            </div>

            {
                endDate && (
                    <div className={styles.price_direction}>
                        <div className={styles.direction_header}>
                            <div className={styles.direction_label}>
                                <div className={styles.direction_icon_wrapper}>
                                    <img src={arrowIcon} alt="обратно" className={styles.rotated} />
                                </div>
                                <span>Обратно</span>
                            </div>
                            <button
                                className={styles.expand_btn}
                                onClick={() => setShowTimeBack(!showTimeBack)}
                            >
                                <img src={showTimeBack ? minusIcon : plusIcon} alt="toggle" />
                            </button>
                        </div>
                        {showTimeBack && (
                            <div className={styles.time_blocks}>
                                <div className={styles.time_block}>
                                    <span className={styles.time_label}>Время отбытия</span>
                                    <TimeRangeSlider
                                        values={filters.timeBack.departure}
                                        onChange={(newRange) => handleTimeBackChange('departure', newRange)}
                                    />
                                </div>
                                <div className={styles.time_block}>
                                    <span className={styles.time_label}>Время прибытия</span>
                                    <TimeRangeSlider
                                        values={filters.timeBack.arrival}
                                        onChange={(newRange) => handleTimeBackChange('arrival', newRange)}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                )
            }
        </aside >
    );
};

const ToggleItem = ({ label, icon, checked, onChange }) => (
    <label className={styles.toggle_item}>
        <div className={styles.toggle_left}>
            <img src={icon} alt={label} className={styles.toggle_icon} />
            <span className={styles.toggle_label}>{label}</span>
        </div>
        <div
            className={`${styles.toggle_switch} ${checked ? styles.active : ''}`}
            onClick={onChange}
        >
            <div className={`${styles.toggle_knob} ${checked ? styles.active : ''}`} />
        </div>
    </label>
);


export default FilterSidebar;