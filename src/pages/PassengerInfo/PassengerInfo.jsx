import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ProgressSteps from '../../components/ProgressSteps/ProgressSteps';
import SearchHero from '../../components/SearchHero/SearchHero';
import TripDetailsSidebar from './TripDetailsSidebar';
import PassengerCard from './PassengerCard';
import styles from './PassengerInfo.module.scss';
import addIcon from '../../assets/add-plus.svg';

const PassengerInfo = () => {
    const location = useLocation();
    const navigate = useNavigate();

    if (!location.state) {
        navigate('/train-selection');
        return null;
    }
    const {
        selectedSeats = [],
        passengers = { adults: 0, children: 0, infants: 0 },
        departureInfo,
        arrivalInfo,
        totalPrice = 0,
        passengersData: initialPassengersData = null,
        contact: initialContact = null,
        paymentMethod: initialPaymentMethod = null,
    } = location.state;

    const [passengersData, setPassengersData] = useState(() => {
        if (initialPassengersData && initialPassengersData.length > 0) {
            return initialPassengersData;
        }
        const initial = [];
        for (let i = 0; i < passengers.adults; i++) {
            const seat = selectedSeats[i] || null;
            initial.push({
                id: `adult-${i}`,
                type: 'adult',
                seat,
                lastName: '',
                firstName: '',
                patronymic: '',
                gender: true,
                birthday: '',
                limitedMobility: false,
                documentType: 'Паспорт РФ',
                documentData: '',
            });
        }
        for (let i = 0; i < passengers.children; i++) {
            const seat = selectedSeats[passengers.adults + i] || null;
            initial.push({
                id: `child-${i}`,
                type: 'child',
                seat,
                lastName: '',
                firstName: '',
                patronymic: '',
                gender: true,
                birthday: '',
                limitedMobility: false,
                documentType: 'Свидетельство о рождении',
                documentData: '',
            });
        }
        for (let i = 0; i < passengers.infants; i++) {
            initial.push({
                id: `infant-${i}`,
                type: 'infant',
                seat: null,
                lastName: '',
                firstName: '',
                patronymic: '',
                gender: true,
                birthday: '',
                limitedMobility: false,
                documentType: 'Свидетельство о рождении',
                documentData: '',
            });
        }
        return initial;
    });

    const [expandedIds, setExpandedIds] = useState([]);
    const [errors, setErrors] = useState({});

    const validateField = (passenger, field, value) => {
        const type = passenger.type;
        const docType = passenger.documentType;

        switch (field) {
            case 'lastName':
                if (!value.trim()) return 'Фамилия обязательна';
                if (!/^[А-Яа-яЁё\-]+$/.test(value))
                    return 'Только русские буквы и дефис';
                return null;
            case 'firstName':
                if (!value.trim()) return 'Имя обязательно';
                if (!/^[А-Яа-яЁё\-]+$/.test(value))
                    return 'Только русские буквы и дефис';
                return null;
            case 'birthday':
                if (!value.trim()) return 'Дата рождения обязательна';
                const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
                if (!dateRegex.test(value)) return 'Формат ДД/ММ/ГГГГ';
                const [_, day, month, year] = value.match(dateRegex);
                const date = new Date(`${year}-${month}-${day}`);
                if (date.toString() === 'Invalid Date') return 'Неверная дата';
                const today = new Date();
                let age = today.getFullYear() - date.getFullYear();
                const m = today.getMonth() - date.getMonth();
                if (m < 0 || (m === 0 && today.getDate() < date.getDate())) age--;
                if (type === 'adult' && age < 18) return 'Возраст должен быть не менее 18 лет';
                if (type === 'child' && (age < 0 || age > 17)) return 'Возраст от 0 до 17 лет';
                if (type === 'infant' && (age < 0 || age > 1)) return 'Возраст до 1 года';
                return null;
            case 'documentData':
                if (!value.trim()) return 'Документ обязателен';
                if (type === 'child' || type === 'infant') {
                    const birthCertRegex = /^[А-ЯA-ZIVX]{3,4}-[А-Я]{2}-\d{6}$/i;
                    if (!birthCertRegex.test(value)) return 'Формат: VIII-ЫП-123456';
                    return null;
                } else {
                    if (docType === 'Паспорт РФ') {
                        const [series, number] = value.split(' ');
                        if (!series || !number) return 'Введите серию и номер через пробел';
                        if (!/^\d{4}$/.test(series)) return 'Серия: 4 цифры';
                        if (!/^\d{6}$/.test(number)) return 'Номер: 6 цифр';
                        return null;
                    } else if (docType === 'Загранпаспорт') {
                        if (!/^\d{9}$/.test(value)) return 'Номер загранпаспорта: 9 цифр';
                        return null;
                    } else if (docType === 'Свидетельство о рождении') {
                        const birthCertRegex = /^[А-ЯA-ZIVX]{3,4}-[А-Я]{2}-\d{6}$/i;
                        if (!birthCertRegex.test(value)) return 'Формат: VIII-ЫП-123456';
                        return null;
                    }
                }
                return null;
        }
    };

    const validatePassenger = (passenger) => {
        const fields = ['lastName', 'firstName', 'patronymic', 'gender', 'birthday', 'documentData'];
        const newErrors = {};
        fields.forEach(field => {
            const error = validateField(passenger, field, passenger[field]);
            if (error) newErrors[field] = error;
        });
        return newErrors;
    };

    const handleChange = (id, field, value) => {
        setPassengersData(prev =>
            prev.map(p => (p.id === id ? { ...p, [field]: value } : p))
        );
        const passenger = passengersData.find(p => p.id === id);
        if (passenger) {
            const error = validateField(passenger, field, value);
            setErrors(prev => {
                const currentErrors = { ...prev[id] };
                if (error) {
                    currentErrors[field] = error;
                } else {
                    delete currentErrors[field];
                }
                if (Object.keys(currentErrors).length === 0) {
                    const { [id]: _, ...rest } = prev;
                    return rest;
                }
                return {
                    ...prev,
                    [id]: currentErrors
                };
            });
        }
    };

    const toggleExpand = (id) => {
        setExpandedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const addPassenger = () => {
        const newId = `adult-${Date.now()}`;
        const newPassenger = {
            id: newId,
            type: 'adult',
            seat: null,
            lastName: '',
            firstName: '',
            patronymic: '',
            gender: true,
            birthday: '',
            limitedMobility: false,
            documentType: 'Паспорт РФ',
            documentData: '',
        };
        setPassengersData(prev => [...prev, newPassenger]);
        setExpandedIds(prev => [...prev, newId]);
    };

    const removePassenger = (id) => {
        setPassengersData(prev => prev.filter(p => p.id !== id));
        setExpandedIds(prev => prev.filter(expId => expId !== id));
        setErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors[id];
            return newErrors;
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const allErrors = {};
        let hasErrors = false;
        passengersData.forEach(p => {
            const passengerErrors = validatePassenger(p);
            if (Object.keys(passengerErrors).length > 0) {
                allErrors[p.id] = passengerErrors;
                hasErrors = true;
            }
        });
        if (hasErrors) {
            setErrors(allErrors);
            const firstErrorId = Object.keys(allErrors)[0];
            document.getElementById(`passenger-${firstErrorId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }
        navigate('/order-payment', {
            state: {
                passengersData,
                totalPrice,
                selectedSeats,
                departureInfo,
                arrivalInfo,
                passengers,
                contact: initialContact,
                paymentMethod: initialPaymentMethod,
            }
        });
    };

    const handleNextPassenger = (currentIndex) => {
        const nextIndex = currentIndex + 1;
        if (nextIndex < passengersData.length) {
            const nextId = passengersData[nextIndex].id;
            const currentId = passengersData[currentIndex].id;
            setExpandedIds(prev => [...prev.filter(id => id !== currentId), nextId]);
            setTimeout(() => {
                document.getElementById(`passenger-${nextId}`)?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }, 100);
        }
    };

    return (
        <div className={styles['passenger-info-page']}>
            <SearchHero
                fromCity={departureInfo?.from?.city?.name || ''}
                toCity={departureInfo?.to?.city?.name || ''}
                dateStart={departureInfo?.from?.datetime ? new Date(departureInfo.from.datetime * 1000) : null}
                dateEnd={arrivalInfo?.from?.datetime ? new Date(arrivalInfo.from.datetime * 1000) : null}
                setFromCity={() => { }}
                setToCity={() => { }}
                setDateStart={() => { }}
                setDateEnd={() => { }}
                formLoading={false}
                onSubmit={() => { }}
            />
            <ProgressSteps activeStep={1} />
            <div className={styles['passenger-info-content']}>
                <TripDetailsSidebar
                    departureInfo={departureInfo}
                    arrivalInfo={arrivalInfo}
                    passengers={passengers}
                    selectedSeats={selectedSeats}
                    totalPrice={totalPrice}
                    passengersData={passengersData}
                />
                <div className={styles['main-content']}>
                    <form onSubmit={handleSubmit}>
                        {passengersData.map((passenger, index) => (
                            <PassengerCard
                                key={passenger.id}
                                cardId={passenger.id}
                                passenger={passenger}
                                index={index}
                                totalPassengers={passengersData.length}
                                expandedIds={expandedIds}
                                onToggle={toggleExpand}
                                onChange={handleChange}
                                onNext={handleNextPassenger}
                                onRemove={removePassenger}
                                errors={errors[passenger.id] || {}}
                            />
                        ))}
                        <div className={styles['add-passenger']} onClick={addPassenger}>
                            <span>Добавить пассажира</span>
                            <img src={addIcon} alt="Добавить" className={styles['add-icon']} />
                        </div>
                        <div className={styles['form-actions']}>
                            <button type="submit" className={styles['next-button']}>
                                Далее
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PassengerInfo;