import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import ProgressSteps from '../../components/ProgressSteps/ProgressSteps';
import FilterSidebar from '../../components/FilterSidebar/FilterSidebar';
import LastTickets from '../../components/LastTictkets/LastTickets';
import Popup from '../../components/Popup/Popup';
import SearchHero from '../../components/SearchHero/SearchHero';
import styles from './TrainSelection.module.scss';
import TrainDirectionBlock from './TrainDirectionBlock';
import {
    getDurationParts,
    getSeatPrice
} from './utils';
import { API_BASE_URL, MAX_ADULTS, SERVICE_PRICES } from './constants';
import TrainInfoBlock from './TrainInfoBlock';
import PassengerCounters from './PassengerCounters';
import backArrowIcon from '../../assets/arrow-start.png';
import coupeIcon from '../../assets/coupe.svg';
import platzkartIcon from '../../assets/placecard.svg';
import seatedIcon from '../../assets/sit-icon.svg';
import luxIcon from '../../assets/star.svg';

const TrainSelection = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const departureId = location.state?.departure?._id || searchParams.get('departureId');
    const arrivalId = location.state?.arrival?._id || searchParams.get('arrivalId');

    const [fromCity, setFromCity] = useState(() => searchParams.get('from_city_name') || '');
    const [toCity, setToCity] = useState(() => searchParams.get('to_city_name') || '');
    const [dateStart, setDateStart] = useState(() => {
        const param = searchParams.get('date_start');
        return param ? new Date(param + 'T00:00:00') : null;
    });
    const [dateEnd, setDateEnd] = useState(() => {
        const param = searchParams.get('date_end');
        return param ? new Date(param + 'T00:00:00') : null;
    });
    const [formLoading, setFormLoading] = useState(false);

    const { departure: departureInfo, arrival: arrivalInfo } = location.state || {};

    const [departureCarriages, setDepartureCarriages] = useState([]);
    const [arrivalCarriages, setArrivalCarriages] = useState([]);
    const [loading, setLoading] = useState({ departure: false, arrival: false });
    const [error, setError] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [services, setServices] = useState({});

    const [wagonServices, setWagonServices] = useState({});

    const [adults, setAdults] = useState('1');
    const [children, setChildren] = useState('0');
    const [infants, setInfants] = useState('0');
    const [adultsError, setAdultsError] = useState('');
    const [childrenError, setChildrenError] = useState('');
    const [infantsError, setInfantsError] = useState('');
    const [showPopup, setShowPopup] = useState(false);
    const [popupMessage, setPopupMessage] = useState('');
    const totalPassengers = Number(adults) + Number(children);

    const totalOccupiedSeats = [...departureCarriages, ...arrivalCarriages].reduce((acc, carriageItem) => {
        const total = carriageItem.seats.length;
        const available = carriageItem.seats.filter(s => s.available).length;
        return acc + (total - available);
    }, 0);

    useEffect(() => {
        setSelectedSeats([]);
        setServices({});
    }, [adults, children, infants]);

    useEffect(() => {
        if (!departureId) {
            setError('Не указано направление "туда"');
            return;
        }

        const fetchDirection = async (id, direction) => {
            try {
                setLoading(prev => ({ ...prev, [direction]: true }));
                const response = await fetch(`${API_BASE_URL}/routes/${id}/seats`);
                if (!response.ok) throw new Error(`Ошибка загрузки вагонов для направления ${direction}`);
                const data = await response.json();
                if (direction === 'departure') setDepartureCarriages(data);
                else setArrivalCarriages(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(prev => ({ ...prev, [direction]: false }));
            }
        };

        fetchDirection(departureId, 'departure');
        if (arrivalId) {
            fetchDirection(arrivalId, 'arrival');
        }
    }, [departureId, arrivalId]);

    const toggleWagonService = (carriageId, service) => {
        setWagonServices(prev => ({
            ...prev,
            [carriageId]: {
                ...prev[carriageId],
                [service]: !prev[carriageId]?.[service]
            }
        }));
    };

    const [selectedDepartureType, setSelectedDepartureType] = useState(null);
    const [selectedArrivalType, setSelectedArrivalType] = useState(null);

    const departureAvailableTypes = [...new Set(departureCarriages.map(item => item.coach.class_type))].filter(Boolean);
    const arrivalAvailableTypes = [...new Set(arrivalCarriages.map(item => item.coach.class_type))].filter(Boolean);

    const filteredDepartureCarriages = selectedDepartureType
        ? departureCarriages.filter(item => item.coach.class_type === selectedDepartureType)
        : departureCarriages;
    const filteredArrivalCarriages = selectedArrivalType
        ? arrivalCarriages.filter(item => item.coach.class_type === selectedArrivalType)
        : arrivalCarriages;

    useEffect(() => {
        if (departureCarriages.length > 0 && departureAvailableTypes.length > 0) {
            const preferred = ['fourth', 'third', 'second', 'first'];
            for (let p of preferred) {
                if (departureAvailableTypes.includes(p)) {
                    setSelectedDepartureType(p);
                    break;
                }
            }
        }
    }, [departureCarriages]);
    useEffect(() => {
        if (departureCarriages.length > 0) {
            const types = departureCarriages.map(item => item.coach.class_type);
            console.log('Типы вагонов "туда":', types);
        }
    }, [departureCarriages]);

    useEffect(() => {
        if (arrivalCarriages.length > 0 && arrivalAvailableTypes.length > 0) {
            const preferred = ['fourth', 'third', 'second', 'first'];
            for (let p of preferred) {
                if (arrivalAvailableTypes.includes(p)) {
                    setSelectedArrivalType(p);
                    break;
                }
            }
        }
    }, [arrivalCarriages]);

    const typeIcons = [
        { code: 'fourth', icon: seatedIcon, label: 'Сидячий' },
        { code: 'third', icon: platzkartIcon, label: 'Плацкарт' },
        { code: 'second', icon: coupeIcon, label: 'Купе' },
        { code: 'first', icon: luxIcon, label: 'Люкс' }
    ];

    const handleTypeSelect = (typeCode, direction) => {
        if (direction === 'departure') {
            setSelectedDepartureType(prev => prev === typeCode ? null : typeCode);
        } else {
            setSelectedArrivalType(prev => prev === typeCode ? null : typeCode);
        }
    };

    const canSelectMoreInDirection = (directionId) => {
        const selectedInDirection = selectedSeats.filter(seat => seat.directionId === directionId).length;
        return selectedInDirection < totalPassengers;
    };

    const handleSeatClick = (directionId, carriage, seat) => {
        if (!seat.available) return;

        const seatKey = `${directionId}-${carriage._id}-${seat.index}`;
        const existingIndex = selectedSeats.findIndex(s => s.key === seatKey);

        if (existingIndex >= 0) {
            setSelectedSeats(prev => prev.filter((_, i) => i !== existingIndex));
            setServices(prev => {
                const newServices = { ...prev };
                delete newServices[seatKey];
                return newServices;
            });
        } else {
            if (!canSelectMoreInDirection(directionId)) {
                setPopupMessage(`Вы уже выбрали максимальное количество мест (${totalPassengers}) для этого направления.`);
                setShowPopup(true);
                return;
            }

            const price = getSeatPrice(carriage, seat.index);
            const newSeat = {
                key: seatKey,
                directionId,
                carriageId: carriage._id,
                seatIndex: seat.index,
                basePrice: price,
                carriage,
            };
            setSelectedSeats(prev => [...prev, newSeat]);
            setServices(prev => ({
                ...prev,
                [seatKey]: { linens: false, wifi: false }
            }));
        }
    };

    const handleServiceChange = (seatKey, serviceType, checked) => {
        setServices(prev => ({
            ...prev,
            [seatKey]: { ...prev[seatKey], [serviceType]: checked }
        }));
    };

    const calculateTotalPrice = () => {
        let total = selectedSeats.reduce((sum, seat) => {
            let seatTotal = seat.basePrice;
            const seatServices = services[seat.key];
            if (seatServices) {
                if (seatServices.linens && !seat.carriage.is_linens_included) {
                    seatTotal += seat.carriage.linens_price || 0;
                }
                if (seatServices.wifi) {
                    seatTotal += seat.carriage.wifi_price || 0;
                }
            }
            return sum + seatTotal;
        }, 0);

        Object.entries(wagonServices).forEach(([carriageId, svc]) => {
            const carriage = [...departureCarriages, ...arrivalCarriages].find(c => c.coach._id === carriageId)?.coach;
            if (!carriage) return;

            if (svc.wifi) total += carriage.wifi_price || 0;
            if (svc.conditioner) total += SERVICE_PRICES.conditioner;
            if (svc.meal) total += SERVICE_PRICES.meal;
            if (svc.linens && !carriage.is_linens_included) {
                total += carriage.linens_price || 0;
            }
        });

        return total;
    };

    const canProceed = () => {
        const departureCount = selectedSeats.filter(s => s.directionId === departureId).length;
        if (departureCount !== Number(adults) + Number(children)) return false;
        if (arrivalId) {
            const arrivalCount = selectedSeats.filter(s => s.directionId === arrivalId).length;
            if (arrivalCount !== Number(adults) + Number(children)) return false;
        }
        return true;
    };

    const handleNext = () => {
        if (!canProceed()) return;

        const totalPrice = calculateTotalPrice();

        const seatsWithServices = selectedSeats.map(seat => ({
            ...seat,
            services: services[seat.key] || { linens: false, wifi: false },
            totalPrice: (() => {
                let total = seat.basePrice;
                const svc = services[seat.key];
                if (svc) {
                    if (svc.linens && !seat.carriage.is_linens_included) total += seat.carriage.linens_price || 0;
                    if (svc.wifi) total += seat.carriage.wifi_price || 0;
                }
                return total;
            })(),
        }));

        navigate('/passenger-info', {
            state: {
                selectedSeats: seatsWithServices,
                passengers: { adults, children, infants },
                departureInfo,
                arrivalInfo,
                wagonServices,
                services,
                totalPrice,
            }
        });
    };
    const validateAdults = (value) => {
        if (value === '') return 'Введите количество взрослых';
        const num = Number(value);
        if (isNaN(num)) return 'Введите число';
        if (num < 1) return 'Минимум 1 взрослый';
        if (num > MAX_ADULTS) return `Максимум ${MAX_ADULTS} взрослых`;
        return '';
    };

    const validateChildren = (value) => {
        if (value === '') return '';
        const num = Number(value);
        if (isNaN(num)) return 'Введите число';
        if (num < 0) return 'Число не может быть отрицательным';
        const max = Number(adults) * 2;
        if (num > max) return `Максимум ${max} детей с местом`;
        return '';
    };

    const validateInfants = (value) => {
        if (value === '') return '';
        const num = Number(value);
        if (isNaN(num)) return 'Введите число';
        if (num < 0) return 'Число не может быть отрицательным';
        const max = Number(adults);
        if (num > max) return `Максимум ${max} детей без места`;
        return '';
    };

    const handleAdultsChange = (e) => {
        const value = e.target.value;
        setAdults(value);
        setAdultsError(validateAdults(value));
    };

    const handleChildrenChange = (e) => {
        const value = e.target.value;
        setChildren(value);
        setChildrenError(validateChildren(value));
    };

    const handleInfantsChange = (e) => {
        const value = e.target.value;
        setInfants(value);
        setInfantsError(validateInfants(value));
    };

    const handleAdultsBlur = () => {
        const num = Number(adults);
        if (isNaN(num) || num < 1) {
            setAdults('1');
            setAdultsError('');
        } else if (num > MAX_ADULTS) {
            setAdults(String(MAX_ADULTS));
            setAdultsError('');
        }
    };

    const handleChildrenBlur = () => {
        const num = Number(children);
        if (isNaN(num) || num < 0) {
            setChildren('0');
            setChildrenError('');
        } else {
            const max = Number(adults) * 2;
            if (num > max) {
                setChildren(String(max));
                setChildrenError('');
            }
        }
    };

    const handleInfantsBlur = () => {
        const num = Number(infants);
        if (isNaN(num) || num < 0) {
            setInfants('0');
            setInfantsError('');
        } else {
            const max = Number(adults);
            if (num > max) {
                setInfants(String(max));
                setInfantsError('');
            }
        }
    };

    const goBack = () => navigate(-1);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!fromCity || !toCity || !dateStart) return;

        setFormLoading(true);
        try {
            const fromResponse = await fetch(`${API_BASE_URL}/routes/cities?name=${encodeURIComponent(fromCity)}`);
            const fromData = await fromResponse.json();
            if (!fromData.length) throw new Error('Город отправления не найден');
            const fromCityId = fromData[0]._id;

            const toResponse = await fetch(`${API_BASE_URL}/routes/cities?name=${encodeURIComponent(toCity)}`);
            const toData = await toResponse.json();
            if (!toData.length) throw new Error('Город назначения не найден');
            const toCityId = toData[0]._id;

            const formatDateForApi = (date) => {
                if (!date) return '';
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const day = String(date.getDate()).padStart(2, '0');
                return `${year}-${month}-${day}`;
            };

            const params = new URLSearchParams({
                from_city_id: fromCityId,
                to_city_id: toCityId,
                from_city_name: fromCity,
                to_city_name: toCity,
                date_start: formatDateForApi(dateStart),
            });
            if (dateEnd) params.append('date_end', formatDateForApi(dateEnd));

            navigate(`/search?${params.toString()}`);
        } catch (error) {
            alert(error.message);
        } finally {
            setFormLoading(false);
        }
    };

    if (error) return <div className={styles.error}>{error}</div>;

    const duration = departureInfo ? getDurationParts(departureInfo.duration) : { hours: 0, minutes: 0 };

    return (
        <div className={styles['train-selection-page']}>
            <SearchHero
                fromCity={fromCity}
                setFromCity={setFromCity}
                toCity={toCity}
                setToCity={setToCity}
                dateStart={dateStart}
                setDateStart={setDateStart}
                dateEnd={dateEnd}
                setDateEnd={setDateEnd}
                formLoading={formLoading}
                onSubmit={handleSubmit}
            />
            <ProgressSteps activeStep={0} />
            <div className={styles['train-selection-content']}>
                <aside className={styles['sidebar']}>
                    <FilterSidebar
                        filters={{
                            seatTypes: {
                                coupe: false,
                                platzkart: false,
                                seated: false,
                                lux: false,
                                wifi: false,
                                express: false,
                            },
                            priceRange: [0, 10000],
                            timeThere: { departure: [0, 24], arrival: [0, 24] },
                            timeBack: { departure: [0, 24], arrival: [0, 24] },
                        }}
                        setFilters={() => { }}
                        startDate={null}
                        endDate={null}
                        onStartDateChange={() => { }}
                        onEndDateChange={() => { }}
                    />
                    <LastTickets />
                </aside>
                <div className={styles['right-column']}>
                    <h1 className={styles['page-title']}>Выбор мест</h1>
                    <div className={styles['block-direction']}>
                        <div className={styles['header-row']}>
                            <div className={styles['icon-square']}>
                                <img src={backArrowIcon} alt="←" />
                            </div>
                            <button className={styles['back-button']} onClick={goBack}>
                                Выбрать другой поезд
                            </button>
                        </div>
                        <TrainInfoBlock info={departureInfo} />

                        <PassengerCounters
                            adults={adults}
                            children={children}
                            infants={infants}
                            adultsError={adultsError}
                            childrenError={childrenError}
                            infantsError={infantsError}
                            onAdultsChange={handleAdultsChange}
                            onChildrenChange={handleChildrenChange}
                            onInfantsChange={handleInfantsChange}
                            onAdultsBlur={handleAdultsBlur}
                            onChildrenBlur={handleChildrenBlur}
                            onInfantsBlur={handleInfantsBlur}
                            MAX_ADULTS={MAX_ADULTS}
                        />
                        <div className={styles['section-divider']} />
                        <TrainDirectionBlock
                            carriages={filteredDepartureCarriages}
                            availableTypes={departureAvailableTypes}
                            selectedType={selectedDepartureType}
                            onTypeSelect={(code) => handleTypeSelect(code, 'departure')}
                            loading={loading.departure}
                            directionId={departureId}
                            selectedSeats={selectedSeats}
                            services={services}
                            onSeatClick={handleSeatClick}
                            onServiceChange={handleServiceChange}
                            totalPassengers={totalPassengers}
                            wagonServices={wagonServices}
                            onToggleWagonService={toggleWagonService}
                            totalOccupiedSeats={totalOccupiedSeats}
                            typeIcons={typeIcons}
                        />
                    </div>

                    {arrivalId && (
                        <div className={styles['block-direction']}>
                            <div className={`${styles['header-row']} ${styles['right-aligned']}`}>
                                <div className={styles['icon-square']}>
                                    <img src={backArrowIcon} alt="→" style={{ transform: 'rotate(180deg)' }} />
                                </div>
                                <button className={styles['back-button']} onClick={goBack}>
                                    Выбрать другой поезд
                                </button>
                            </div>
                            {arrivalInfo && <TrainInfoBlock info={arrivalInfo} />}
                            <PassengerCounters
                                adults={adults}
                                children={children}
                                infants={infants}
                                adultsError={adultsError}
                                childrenError={childrenError}
                                infantsError={infantsError}
                                onAdultsChange={handleAdultsChange}
                                onChildrenChange={handleChildrenChange}
                                onInfantsChange={handleInfantsChange}
                                onAdultsBlur={handleAdultsBlur}
                                onChildrenBlur={handleChildrenBlur}
                                onInfantsBlur={handleInfantsBlur}
                                MAX_ADULTS={MAX_ADULTS}
                            />

                            <div className={styles['section-divider']} />
                            <TrainDirectionBlock
                                carriages={filteredArrivalCarriages}
                                availableTypes={arrivalAvailableTypes}
                                selectedType={selectedArrivalType}
                                onTypeSelect={(code) => handleTypeSelect(code, 'arrival')}
                                loading={loading.arrival}
                                directionId={arrivalId}
                                selectedSeats={selectedSeats}
                                services={services}
                                onSeatClick={handleSeatClick}
                                onServiceChange={handleServiceChange}
                                totalPassengers={totalPassengers}
                                wagonServices={wagonServices}
                                onToggleWagonService={toggleWagonService}
                                totalOccupiedSeats={totalOccupiedSeats}
                                typeIcons={typeIcons}
                            />
                        </div>
                    )}

                    <button
                        className={`${styles['next-button']} ${!canProceed() ? styles['disabled'] : ''}`}
                        onClick={handleNext}
                        disabled={!canProceed()}
                    >
                        Далее
                    </button>
                </div>
            </div>
            {showPopup && (
                <Popup message={popupMessage} onClose={() => setShowPopup(false)} />
            )}
        </div>
    );
};

export default TrainSelection;