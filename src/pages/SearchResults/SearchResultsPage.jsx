import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import DatePicker, { registerLocale } from 'react-datepicker';
import ru from 'date-fns/locale/ru';
import 'react-datepicker/dist/react-datepicker.css';
import ProgressSteps from '../../components/ProgressSteps/ProgressSteps';
import SearchResults from '../SearchResults/SearchResults';
import LoadingScreen from '../../components/LoadingScreen/LoadingScreen';
import NoResultsScreen from '../../components/NoResultScreen/NoResultScreen';
import SearchHero from '../../components/SearchHero/SearchHero';
import styles from './SearchResultsPage.module.scss';
import FilterSidebar from '../../components/FilterSidebar/FilterSidebar';
import LastTickets from '../../components/LastTictkets/LastTickets';

registerLocale('ru', ru);

const API_BASE_URL = 'https://students.netoservices.ru/fe-diplom';

const SearchResultsPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const [fromCity, setFromCity] = useState(() => searchParams.get('from_city_name') || '');
    const [toCity, setToCity] = useState(() => searchParams.get('to_city_name') || '');
    const [dateStart, setDateStart] = useState(null);
    const [dateEnd, setDateEnd] = useState(null);
    const [formLoading, setFormLoading] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [trains, setTrains] = useState([]);
    const [total, setTotal] = useState(0);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({
        seatTypes: {
            coupe: false,
            platzkart: false,
            seated: false,
            lux: false,
            wifi: false,
            express: false,
        },
        priceRange: [1920, 7000],
        timeThere: { departure: [0, 24], arrival: [0, 24] },
        timeBack: { departure: [0, 24], arrival: [0, 24] },
    });

    const [fromSuggestions, setFromSuggestions] = useState([]);
    const [toSuggestions, setToSuggestions] = useState([]);
    const [showFromSuggestions, setShowFromSuggestions] = useState(false);
    const [showToSuggestions, setShowToSuggestions] = useState(false);
    const [fromLoadingSuggestions, setFromLoadingSuggestions] = useState(false);
    const [toLoadingSuggestions, setToLoadingSuggestions] = useState(false);

    const [sortBy, setSortBy] = useState('price');
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    const handleSortChange = (value) => {
        setSortBy(value);
        setCurrentPage(1);
    };

    const handleItemsPerPageChange = (value) => {
        setItemsPerPage(value);
        setCurrentPage(1);
    };

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };

    const fromCityId = searchParams.get('from_city_id');
    const toCityId = searchParams.get('to_city_id');
    const dateStartParam = searchParams.get('date_start');
    const dateEndParam = searchParams.get('date_end');

    useEffect(() => {
        setDateStart(dateStartParam ? new Date(dateStartParam + 'T00:00:00') : null);
        setDateEnd(dateEndParam ? new Date(dateEndParam + 'T00:00:00') : null);
    }, [dateStartParam, dateEndParam]);

    useEffect(() => {
        if (!fromCityId || !toCityId || !dateStartParam) return;

        const fetchRoutes = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const params = new URLSearchParams({
                    from_city_id: fromCityId,
                    to_city_id: toCityId,
                    date_start: dateStartParam,
                });
                if (dateEndParam) params.append('date_end', dateEndParam);

                const response = await fetch(`${API_BASE_URL}/routes?${params}`);
                if (!response.ok) throw new Error('Ошибка загрузки данных');
                const data = await response.json();
                const items = data.items || [];

                const departures = [];
                const arrivals = [];
                const departureIds = new Set();
                const arrivalIds = new Set();

                items.forEach(item => {
                    if (item.departure && !departureIds.has(item.departure._id)) {
                        departures.push(item.departure);
                        departureIds.add(item.departure._id);
                    }
                    if (item.arrival && !arrivalIds.has(item.arrival._id)) {
                        arrivals.push(item.arrival);
                        arrivalIds.add(item.arrival._id);
                    }
                });

                const combinations = [];

                if (!dateEndParam) {
                    departures.forEach(dep => {
                        combinations.push({ departure: dep, arrival: null });
                    });
                } else {
                    departures.forEach(dep => {
                        arrivals.forEach(arr => {
                            if (arr.from.datetime >= dep.to.datetime) {
                                combinations.push({ departure: dep, arrival: arr });
                            }
                        });
                    });
                }

                const uniqueCombinations = [];
                const seen = new Set();
                combinations.forEach(comb => {
                    const key = `${comb.departure._id}_${comb.arrival?._id || 'none'}`;
                    if (!seen.has(key)) {
                        seen.add(key);
                        uniqueCombinations.push(comb);
                    }
                });

                let minPrice = Infinity;
                let maxPrice = -Infinity;
                uniqueCombinations.forEach(item => {
                    if (item.departure.min_price < minPrice) minPrice = item.departure.min_price;
                    if (item.departure.min_price > maxPrice) maxPrice = item.departure.min_price;
                    if (item.arrival) {
                        if (item.arrival.min_price < minPrice) minPrice = item.arrival.min_price;
                        if (item.arrival.min_price > maxPrice) maxPrice = item.arrival.min_price;
                    }
                });

                if (uniqueCombinations.length === 0) {
                    minPrice = 0;
                    maxPrice = 0;
                }

                setTrains(uniqueCombinations);
                setTotal(uniqueCombinations.length);
                setFilters(prev => ({
                    ...prev,
                    priceRange: [minPrice, maxPrice]
                }));
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRoutes();
    }, [fromCityId, toCityId, dateStartParam, dateEndParam]);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (fromCity.length >= 2) {
                fetchSuggestions(fromCity, setFromSuggestions, setFromLoadingSuggestions);
            } else {
                setFromSuggestions([]);
            }
        }, 150);
        return () => clearTimeout(timer);
    }, [fromCity]);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (toCity.length >= 2) {
                fetchSuggestions(toCity, setToSuggestions, setToLoadingSuggestions);
            } else {
                setToSuggestions([]);
            }
        }, 150);
        return () => clearTimeout(timer);
    }, [toCity]);

    const fetchSuggestions = async (query, setSuggestions, setLoading) => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/routes/cities?name=${encodeURIComponent(query)}`);
            const data = await response.json();
            setSuggestions(data || []);
        } catch (error) {
            console.error('Ошибка загрузки городов:', error);
        } finally {
            setLoading(false);
        }
    };

    const capitalizeEachWord = (str) => {
        if (!str) return '';
        return str.split(' ').map(word => {
            if (word.length === 0) return word;
            return word.toUpperCase();
        }).join(' ');
    };

    const handleFromCityChange = (e) => {
        setFromCity(capitalizeEachWord(e.target.value));
    };

    const handleToCityChange = (e) => {
        setToCity(capitalizeEachWord(e.target.value));
    };

    const updateCityParams = (fromName, toName, fromId, toId) => {
        const params = new URLSearchParams(searchParams);
        if (fromName) params.set('from_city_name', fromName);
        else params.delete('from_city_name');
        if (toName) params.set('to_city_name', toName);
        else params.delete('to_city_name');
        if (fromId) params.set('from_city_id', fromId);
        else params.delete('from_city_id');
        if (toId) params.set('to_city_id', toId);
        else params.delete('to_city_id');
        navigate(`/search?${params.toString()}`, { replace: true });
    };

    // const handleSelectFrom = (city) => {
    //     setFromCity(capitalizeEachWord(city.name));
    //     setFromSuggestions([]);
    //     setShowFromSuggestions(false);
    //     updateCityParams(city.name, toCity, city._id, toCityId);
    // };

    // const handleSelectTo = (city) => {
    //     setToCity(capitalizeEachWord(city.name));
    //     setToSuggestions([]);
    //     setShowToSuggestions(false);
    //     updateCityParams(fromCity, city.name, fromCityId, city._id);
    // };

    const formatDateForApi = (date) => {
        if (!date) return '';
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const handleStartDateChange = (date) => {
        const params = new URLSearchParams(searchParams);
        if (date) {
            params.set('date_start', formatDateForApi(date));
        } else {
            params.delete('date_start');
        }
        navigate(`/search?${params.toString()}`);
    };

    const handleEndDateChange = (date) => {
        const params = new URLSearchParams(searchParams);
        if (date) {
            params.set('date_end', formatDateForApi(date));
        } else {
            params.delete('date_end');
        }
        navigate(`/search?${params.toString()}`);
    };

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

    // const handleSwap = () => {
    //     setFromCity(toCity);
    //     setToCity(fromCity);
    // };

    const handleTicketClick = (ticket) => {
        const departure = ticket.departure || ticket;
        const fromName = departure.from?.city?.name || '';
        const toName = departure.to?.city?.name || '';
        const fromId = departure.from?.city?._id || '';
        const toId = departure.to?.city?._id || '';
        const dateStartTs = departure.from?.datetime;
        const dateStartStr = dateStartTs ? formatDateForApi(new Date(dateStartTs * 1000)) : '';
        let dateEndStr = '';
        if (ticket.arrival) {
            dateEndStr = formatDateForApi(new Date(ticket.arrival.from.datetime * 1000));
        }

        const params = new URLSearchParams();
        params.set('from_city_id', fromId);
        params.set('to_city_id', toId);
        params.set('from_city_name', fromName);
        params.set('to_city_name', toName);
        params.set('date_start', dateStartStr);
        if (dateEndStr) params.set('date_end', dateEndStr);

        navigate(`/search?${params.toString()}`);
    };
    return (
        <div className={styles['search-page']}>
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

            {isLoading ? (
                <LoadingScreen text="ИДЕТ ПОИСК" lineColor="#FCDC9D" fullScreen={false} />
            ) : error ? (
                <div className={styles['search-error']}>Ошибка: {error}</div>
            ) : trains.length > 0 ? (
                <>
                    <ProgressSteps activeStep={0} />
                    <div className={styles['search-content']}>
                        <div className={styles['filter-column']}>
                            <FilterSidebar
                                filters={filters}
                                setFilters={setFilters}
                                startDate={dateStartParam ? new Date(dateStartParam + 'T00:00:00') : null}
                                endDate={dateEndParam ? new Date(dateEndParam + 'T00:00:00') : null}
                                onStartDateChange={handleStartDateChange}
                                onEndDateChange={handleEndDateChange}
                            />
                            <LastTickets onTicketClick={handleTicketClick} />
                        </div>
                        <SearchResults
                            trains={trains}
                            filters={filters}
                            sortBy={sortBy}
                            itemsPerPage={itemsPerPage}
                            currentPage={currentPage}
                            onSortChange={handleSortChange}
                            onItemsPerPageChange={handleItemsPerPageChange}
                            onPageChange={handlePageChange}
                        />
                    </div>
                </>
            ) : (
                <NoResultsScreen />
            )}
        </div>
    );
};

export default SearchResultsPage;