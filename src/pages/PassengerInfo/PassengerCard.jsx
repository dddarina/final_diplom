import { useState, useEffect, useRef } from 'react';
import styles from './PassengerInfo.module.scss';
import plusIcon from '../../assets/add-plus.svg';
import closeIcon from '../../assets/close-icon.svg';
import minusIcon from '../../assets/add-minus.svg';

const PassengerCard = ({
    cardId,
    passenger,
    index,
    expandedIds,
    onToggle,
    onChange,
    onNext,
    totalPassengers,
    onRemove,
    errors = {}
}) => {
    const isExpanded = expandedIds.includes(passenger.id);
    const [series, setSeries] = useState('');
    const [number, setNumber] = useState('');
    const [dateInput, setDateInput] = useState('');

    const hasEverHadError = useRef(false);
    const hasErrors = Object.keys(errors).length > 0;

    useEffect(() => {
        if (hasErrors) {
            hasEverHadError.current = true;
        }
    }, [hasErrors]);

    const showErrorBlock = hasErrors;
    const showSuccessBlock = !hasErrors && hasEverHadError.current;
    const showNeutralBlock = !hasErrors && !hasEverHadError.current;

    const errorMessages = Object.values(errors).filter(msg => msg);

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
        let value = e.target.value;
        if (passenger.documentType === 'Паспорт РФ') {
            value = value.replace(/\D/g, '');
            if (value.length <= 6) {
                setNumber(value);
                updateDocumentData(series, value);
            }
        } else if (passenger.documentType === 'Свидетельство о рождении') {
            value = value.replace(/[^A-Za-zА-Яа-я0-9-]/g, '');
            setNumber(value);
            updateDocumentData(series, value);
        } else if (passenger.documentType === 'Загранпаспорт') {
            value = value.replace(/\D/g, '');
            if (value.length <= 9) {
                setNumber(value);
                updateDocumentData(series, value);
            }
        } else {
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

    const errorClass = (field) => (errors[field] ? styles.error : '');

    const isAdult = passenger.type === 'adult';
    const isChild = passenger.type === 'child' || passenger.type === 'infant';
    const showSeriesNumber = isAdult && passenger.documentType === 'Паспорт РФ';
    const showSingleDocument = (isAdult && passenger.documentType !== 'Паспорт РФ') || isChild;

    return (
        <div
            id={`passenger-${cardId}`}
            className={`${styles['passenger-card']} ${isExpanded ? styles['expanded'] : ''}`}
        >
            <div className={styles['passenger-header']} onClick={() => onToggle(passenger.id)}>
                <span className={`${styles['icon-circle']} ${isExpanded ? styles['expanded'] : ''}`}>
                    <img
                        src={isExpanded ? minusIcon : plusIcon}
                        alt="Пассажир"
                        className={styles['passenger-icon']}
                    />
                </span>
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
                            <label className={errors.lastName ? styles['error-label'] : ''}>Фамилия</label>
                            <input
                                type="text"
                                value={passenger.lastName}
                                onChange={(e) => onChange(passenger.id, 'lastName', e.target.value)}
                                className={errorClass('lastName')}
                            />
                        </div>
                        <div className={styles['form-row']}>
                            <label className={errors.firstName ? styles['error-label'] : ''}>Имя</label>
                            <input
                                type="text"
                                value={passenger.firstName}
                                onChange={(e) => onChange(passenger.id, 'firstName', e.target.value)}
                                className={errorClass('firstName')}
                            />
                        </div>
                        <div className={styles['form-row']}>
                            <label className={errors.patronymic ? styles['error-label'] : ''}>Отчество</label>
                            <input
                                type="text"
                                value={passenger.patronymic}
                                onChange={(e) => onChange(passenger.id, 'patronymic', e.target.value)}
                                className={errorClass('patronymic')}
                            />
                        </div>
                    </div>

                    <div className={`${styles['passenger-row']} ${styles['passenger-row-gender']}`}>
                        <div className={styles['form-row']}>
                            <label className={errors.gender ? styles['error-label'] : ''}>Пол</label>
                            <div className={styles['gender-buttons']}>
                                <button
                                    type="button"
                                    className={`${styles['gender-btn']} ${passenger.gender === true ? styles['active'] : ''} ${errors.gender ? styles.error : ''}`}
                                    onClick={() => onChange(passenger.id, 'gender', true)}
                                >
                                    М
                                </button>
                                <button
                                    type="button"
                                    className={`${styles['gender-btn']} ${passenger.gender === false ? styles['active'] : ''} ${errors.gender ? styles.error : ''}`}
                                    onClick={() => onChange(passenger.id, 'gender', false)}
                                >
                                    Ж
                                </button>
                            </div>
                        </div>
                        <div className={styles['form-row']}>
                            <label className={errors.birthday ? styles['error-label'] : ''}>Дата рождения</label>
                            <input
                                type="text"
                                value={dateInput}
                                onChange={handleDateChange}
                                placeholder="ДД/ММ/ГГГГ"
                                maxLength="10"
                                className={errorClass('birthday')}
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
                                <span></span>
                                <span>ограниченная подвижность</span>
                            </label>
                        </div>
                    </div>

                    <div className={styles['dashed-divider']} />

                    {isChild ? (
                        <div className={`${styles['passenger-row']} ${styles['passenger-row-docs-child']}`}>
                            <div className={styles['form-row']}>
                                <label>Тип документа</label>
                                <div className={styles['select-wrapper']}>
                                    <select
                                        value={passenger.documentType}
                                        onChange={(e) => {
                                            onChange(passenger.id, 'documentType', e.target.value);
                                            setNumber('');
                                            updateDocumentData(series, '');
                                        }}
                                    >
                                        <option value="Свидетельство о рождении">Свидетельство о рождении</option>
                                    </select>
                                </div>
                            </div>
                            <div className={styles['form-row']} style={{ width: '250px' }}>
                                <label className={errors.documentData ? styles['error-label'] : ''}>Номер свидетельства</label>
                                <input
                                    type="text"
                                    value={number}
                                    onChange={handleNumberChange}
                                    placeholder="VIII-ЫП-123456"
                                    maxLength="20"
                                    className={errorClass('documentData')}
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
                                        onChange={(e) => {
                                            onChange(passenger.id, 'documentType', e.target.value);
                                            setSeries('');
                                            setNumber('');
                                            updateDocumentData('', '');
                                        }}
                                    >
                                        <option value="Паспорт РФ">Паспорт РФ</option>
                                        <option value="Свидетельство о рождении">Свидетельство о рождении</option>
                                        <option value="Загранпаспорт">Загранпаспорт</option>
                                    </select>
                                </div>
                            </div>

                            {showSeriesNumber ? (
                                <>
                                    <div className={styles['form-row']}>
                                        <label className={errors.documentData ? styles['error-label'] : ''}>Серия</label>
                                        <input
                                            type="text"
                                            value={series.split('').join(' ')}
                                            onChange={handleSeriesChange}
                                            placeholder="__ __ __ __"
                                            maxLength="7"
                                            className={errorClass('documentData')}
                                        />
                                    </div>
                                    <div className={styles['form-row']}>
                                        <label>Номер</label>
                                        <input
                                            type="text"
                                            value={number.split('').join(' ')}
                                            onChange={handleNumberChange}
                                            placeholder="__ __ __ __ __ __"
                                            maxLength="11"
                                            className={errorClass('documentData')}
                                        />
                                    </div>
                                </>
                            ) : showSingleDocument ? (
                                <div className={styles['form-row']} style={{ flex: 2 }}>
                                    <label className={errors.documentData ? styles['error-label'] : ''}>
                                        {passenger.documentType === 'Загранпаспорт' ? 'Номер загранпаспорта' : 'Номер документа'}
                                    </label>
                                    <input
                                        type="text"
                                        value={number}
                                        onChange={handleNumberChange}
                                        placeholder={passenger.documentType === 'Загранпаспорт' ? '9 цифр' : 'VIII-ЫП-123456'}
                                        className={errorClass('documentData')}
                                    />
                                </div>
                            ) : null}
                        </div>
                    )}
                    {showErrorBlock && (
                        <div className={styles['error-status-block']}>
                            <div className={styles['status-message']}>
                                <div className={styles['error-list']}>
                                    {errorMessages.map((msg, idx) => (
                                        <div key={idx} className={styles['error-item']}>{msg}</div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {showSuccessBlock && (
                        <div className={styles['success-status-block']}>
                            <div className={styles['status-message']}>
                                <span className={styles['success-text']}>✓ Готово</span>
                            </div>
                            {index < totalPassengers - 1 && (
                                <button className={styles['next-passenger-inside']} onClick={handleNext}>
                                    Следующий пассажир
                                </button>
                            )}
                        </div>
                    )}

                    {showNeutralBlock && index < totalPassengers - 1 && (
                        <div className={styles['neutral-status-block']}>
                            <button className={styles['next-passenger-standalone']} onClick={handleNext}>
                                Следующий пассажир
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default PassengerCard;