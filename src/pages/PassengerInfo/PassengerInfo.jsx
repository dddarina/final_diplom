import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ProgressSteps from '../../components/ProgressSteps/ProgressSteps';
import SearchHero from '../../components/SearchHero/SearchHero';
import Footer from '../../components/Footer/Footer';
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
        totalPrice = 0
    } = location.state;

    const [passengersData, setPassengersData] = useState(() => {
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
                documentType: 'паспорт',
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
                documentType: 'свидетельство о рождении',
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
                documentType: 'свидетельство о рождении',
                documentData: '',
            });
        }
        return initial;
    });

    const [expandedIds, setExpandedIds] = useState([]);

    const handleChange = (id, field, value) => {
        setPassengersData(prev =>
            prev.map(p => (p.id === id ? { ...p, [field]: value } : p))
        );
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
            documentType: 'паспорт',
            documentData: '',
        };
        setPassengersData(prev => [...prev, newPassenger]);
        setExpandedIds(prev => [...prev, newId]);
    };

    const removePassenger = (id) => {
        setPassengersData(prev => prev.filter(p => p.id !== id));
        setExpandedIds(prev => prev.filter(expId => expId !== id));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/order-confirmation', {
            state: {
                passengersData,
                totalPrice,
                selectedSeats,
                passengers,
                departureInfo,
                arrivalInfo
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
                setFromCity={() => {}}
                setToCity={() => {}}
                setDateStart={() => {}}
                setDateEnd={() => {}}
                formLoading={false}
                onSubmit={() => {}}
            />
            <ProgressSteps activeStep={1} />
            <div className={styles['passenger-info-content']}>
                <TripDetailsSidebar
                    departureInfo={departureInfo}
                    arrivalInfo={arrivalInfo}
                    passengers={passengers}
                    selectedSeats={selectedSeats}
                    totalPrice={totalPrice}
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