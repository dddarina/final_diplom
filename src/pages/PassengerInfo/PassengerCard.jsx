import { useState, useEffect } from 'react';
import styles from './PassengerInfo.module.scss';
import plusIcon from '../../assets/add-icon.svg';
import closeIcon from '../../assets/close-icon.svg';
import minusIcon from '../../assets/add-minus.svg';

const PassengerCard = ({ cardId, passenger, index, expandedIds, onToggle, onChange, onNext, totalPassengers, onRemove }) => {
    const isExpanded = expandedIds.includes(passenger.id);

    const [series, setSeries] = useState('');
    const [number, setNumber] = useState('');
    const [dateInput, setDateInput] = useState('');

    const formatSeries = (val) => {
        if (!val) return '';
        return val.split('').join(' ');
    };

    const formatNumber = (val) => {
        if (!val) return '';
        return val.split('').join(' ');
    };

    useEffect(() => {
        if (passenger.documentData) {
            const parts = passenger.documentData.split(' ');
            setSeries(parts[0] || '');
            setNumber(parts[1] || '');
        } else {
            setSeries('');
            setNumber('');
        }
    }, [passenger.documentData]);

    useEffect(() => {
        if (passenger.birthday) {
            if (passenger.birthday.includes('-')) {
                const [year, month, day] = passenger.birthday.split('-');
                setDateInput(`${day}/${month}/${year}`);
            } else {
                setDateInput(passenger.birthday);
            }
        } else {
            setDateInput('');
        }
    }, [passenger.birthday]);

    const updateDocumentData = (newSeries, newNumber) => {
        const combined = `${newSeries} ${newNumber}`.trim();
        onChange(passenger.id, 'documentData', combined);
    };

    const handleSeriesChange = (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length <= 4) {
            setSeries(value);
            updateDocumentData(value, number);
        }
    };

    const handleNumberChange = (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length <= 6) {
            setNumber(value);
            updateDocumentData(series, value);
        }
    };

    const handleDateChange = (e) => {
        let value = e.target.value.replace(/\D/g, '');
        let formatted = '';
        if (value.length > 0) {
            formatted = value.slice(0, 2);
            if (value.length >= 3) {
                formatted += '/' + value.slice(2, 4);
            }
            if (value.length >= 5) {
                formatted += '/' + value.slice(4, 8);
            }
        }
        setDateInput(formatted);
        onChange(passenger.id, 'birthday', formatted);
    };

    const passengerTypeOptions = [
        { value: 'adult', label: 'Взрослый' },
        { value: 'child', label: 'Детский' },
    ];

    const handleNext = () => {
        if (onNext) {
            onNext(index);
        }
    };

    return (
        <div
            id={`passenger-${cardId}`}
            className={`${styles['passenger-card']} ${isExpanded ? styles['expanded'] : ''}`}
        >
            <div className={styles['passenger-header']} onClick={() => onToggle(passenger.id)}>
                <img
                    src={isExpanded ? minusIcon : plusIcon}
                    alt="Пассажир"
                    className={styles['passenger-icon']}
                />
                <span className={styles['passenger-header-title']}>
                    Пассажир {index + 1}
                </span>
                {isExpanded && (
                    <img
                        src={closeIcon}
                        alt="Удалить"
                        className={styles['close-icon']}
                        onClick={(e) => {
                            e.stopPropagation();
                            onRemove(passenger.id);
                        }}
                    />
                )}
            </div>
            {isExpanded && (
                <div className={styles['passenger-body']}>
                    <div className={styles['passenger-row']}>
                        <div className={styles['form-row']}>
                            <div className={styles['select-wrapper']}>
                                <select
                                    value={passenger.type}
                                    onChange={(e) => onChange(passenger.id, 'type', e.target.value)}
                                >
                                    {passengerTypeOptions.map(option => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className={styles['passenger-row']}>
                        <div className={styles['form-row']}>
                            <label>Фамилия</label>
                            <input
                                type="text"
                                value={passenger.lastName}
                                onChange={(e) => onChange(passenger.id, 'lastName', e.target.value)}
                                required
                            />
                        </div>
                        <div className={styles['form-row']}>
                            <label>Имя</label>
                            <input
                                type="text"
                                value={passenger.firstName}
                                onChange={(e) => onChange(passenger.id, 'firstName', e.target.value)}
                                required
                            />
                        </div>
                        <div className={styles['form-row']}>
                            <label>Отчество</label>
                            <input
                                type="text"
                                value={passenger.patronymic}
                                onChange={(e) => onChange(passenger.id, 'patronymic', e.target.value)}
                            />
                        </div>
                    </div>

                    <div className={`${styles['passenger-row']} ${styles['passenger-row-gender']}`}>
                        <div className={styles['form-row']}>
                            <label>Пол</label>
                            <div className={styles['gender-buttons']}>
                                <button
                                    type="button"
                                    className={`${styles['gender-btn']} ${passenger.gender === true ? styles['active'] : ''}`}
                                    onClick={() => onChange(passenger.id, 'gender', true)}
                                >
                                    М
                                </button>
                                <button
                                    type="button"
                                    className={`${styles['gender-btn']} ${passenger.gender === false ? styles['active'] : ''}`}
                                    onClick={() => onChange(passenger.id, 'gender', false)}
                                >
                                    Ж
                                </button>
                            </div>
                        </div>
                        <div className={styles['form-row']}>
                            <label>Дата рождения</label>
                            <input
                                type="text"
                                value={dateInput}
                                onChange={handleDateChange}
                                placeholder="ДД/ММ/ГГГГ"
                                maxLength="10"
                                required
                            />
                        </div>
                    </div>
                    <div className={styles['passenger-row']}>
                        <div className={styles['form-row']}>
                            <label className={styles['checkbox-label']}>
                                <input
                                    type="checkbox"
                                    checked={passenger.limitedMobility}
                                    onChange={(e) => onChange(passenger.id, 'limitedMobility', e.target.checked)}
                                />
                                ограниченная подвижность
                            </label>
                        </div>
                    </div>
                    <div className={styles['dashed-divider']} />
                    {passenger.type === 'child' ? (
                        <div className={`${styles['passenger-row']} ${styles['passenger-row-docs-child']}`}>
                            <div className={styles['form-row']}>
                                <label>Тип документа</label>
                                <div className={styles['select-wrapper']}>
                                    <select
                                        value={passenger.documentType}
                                        onChange={(e) => onChange(passenger.id, 'documentType', e.target.value)}
                                    >
                                        <option value="свидетельство о рождении">Свидетельство о рождении</option>
                                    </select>
                                </div>
                            </div>
                            <div className={styles['form-row']} style={{ width: '180px' }}>
                                <label>Номер</label>
                                <input
                                    type="text"
                                    value={number}
                                    onChange={handleNumberChange}
                                    placeholder="_ _ _ _ _ _ _ _ _ _ _ _"
                                    maxLength="12"
                                    pattern="\d*"
                                    inputMode="numeric"
                                />
                            </div>
                        </div>
                    ) : (
                        <div className={`${styles['passenger-row']} ${styles['passenger-row-docs']}`}>
                            <div className={styles['form-row']}>
                                <label>Тип документа</label>
                                <div className={styles['select-wrapper']}>
                                    <select
                                        value={passenger.documentType}
                                        onChange={(e) => onChange(passenger.id, 'documentType', e.target.value)}
                                    >
                                        <option value="паспорт">Паспорт РФ</option>
                                        <option value="свидетельство о рождении">Свидетельство о рождении</option>
                                        <option value="загранпаспорт">Загранпаспорт</option>
                                    </select>
                                </div>
                            </div>
                            <div className={styles['form-row']}>
                                <label>Серия</label>
                                <input
                                    type="text"
                                    value={formatSeries(series)}
                                    onChange={handleSeriesChange}
                                    placeholder="__ __ __ __"
                                    maxLength="7"
                                    pattern="\d*"
                                    inputMode="numeric"
                                />
                            </div>
                            <div className={styles['form-row']}>
                                <label>Номер</label>
                                <input
                                    type="text"
                                    value={formatNumber(number)}
                                    onChange={handleNumberChange}
                                    placeholder="__ __ __ __ __ __"
                                    maxLength="11"
                                    pattern="\d*"
                                    inputMode="numeric"
                                />
                            </div>
                        </div>
                    )}
                    <div className={styles['dashed-divider']} />

                    {index < totalPassengers - 1 && (
                        <button
                            type="button"
                            className={styles['next-passenger']}
                            onClick={handleNext}
                        >
                            Следующий пассажир
                        </button>
                    )}
                </div>
            )
            }
        </div >
    );
};

export default PassengerCard;