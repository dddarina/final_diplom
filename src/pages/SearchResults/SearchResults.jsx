import React, { useMemo } from 'react';
import TrainCard from './TrainCard';
import CustomSelect from '../../components/CustomSelect/CustomSelect'; 
import styles from './SearchResults.module.scss';

const SearchResults = ({
  trains,
  filters,
  sortBy,
  itemsPerPage,
  currentPage,
  onSortChange,
  onItemsPerPageChange,
  onPageChange
}) => {
  const filteredTrains = trains.filter(train => {
    const { departure, arrival } = train;

    if (departure.min_price < filters.priceRange[0] || departure.min_price > filters.priceRange[1]) return false;
    if (arrival && (arrival.min_price < filters.priceRange[0] || arrival.min_price > filters.priceRange[1])) return false;

    const selectedTypes = Object.entries(filters.seatTypes)
      .filter(([_, val]) => val)
      .map(([key]) => key);
    if (selectedTypes.length > 0) {
      const departureTypes = [];
      if (departure.have_first_class) departureTypes.push('lux');
      if (departure.have_second_class) departureTypes.push('coupe');
      if (departure.have_third_class) departureTypes.push('platzkart');
      if (departure.have_fourth_class) departureTypes.push('seated');
      if (departure.have_wifi) departureTypes.push('wifi');
      if (departure.have_express) departureTypes.push('express');

      const hasCommon = departureTypes.some(type => selectedTypes.includes(type));
      if (!hasCommon) return false;

      if (arrival) {
        const arrivalTypes = [];
        if (arrival.have_first_class) arrivalTypes.push('lux');
        if (arrival.have_second_class) arrivalTypes.push('coupe');
        if (arrival.have_third_class) arrivalTypes.push('platzkart');
        if (arrival.have_fourth_class) arrivalTypes.push('seated');
        if (arrival.have_wifi) arrivalTypes.push('wifi');
        if (arrival.have_express) arrivalTypes.push('express');
        const hasCommonArrival = arrivalTypes.some(type => selectedTypes.includes(type));
        if (!hasCommonArrival) return false;
      }
    }

    const depTime = new Date(departure.from.datetime * 1000);
    const depHour = depTime.getHours() + depTime.getMinutes() / 60;
    const arrTime = new Date(departure.to.datetime * 1000);
    const arrHour = arrTime.getHours() + arrTime.getMinutes() / 60;

    if (depHour < filters.timeThere.departure[0] || depHour > filters.timeThere.departure[1]) return false;
    if (arrHour < filters.timeThere.arrival[0] || arrHour > filters.timeThere.arrival[1]) return false;

    if (arrival) {
      const depBackTime = new Date(arrival.from.datetime * 1000);
      const depBackHour = depBackTime.getHours() + depBackTime.getMinutes() / 60;
      const arrBackTime = new Date(arrival.to.datetime * 1000);
      const arrBackHour = arrBackTime.getHours() + arrBackTime.getMinutes() / 60;

      if (depBackHour < filters.timeBack.departure[0] || depBackHour > filters.timeBack.departure[1]) return false;
      if (arrBackHour < filters.timeBack.arrival[0] || arrBackHour > filters.timeBack.arrival[1]) return false;
    } else {
      const backFilterActive =
        filters.timeBack.departure[0] > 0 || filters.timeBack.departure[1] < 24 ||
        filters.timeBack.arrival[0] > 0 || filters.timeBack.arrival[1] < 24;
      if (backFilterActive) return false;
    }

    return true;
  });

  const sortedTrains = useMemo(() => {
    const sorted = [...filteredTrains];
    switch (sortBy) {
      case 'price':
        sorted.sort((a, b) => a.departure.min_price - b.departure.min_price);
        break;
      case 'duration':
        sorted.sort((a, b) => a.departure.duration - b.departure.duration);
        break;
      case 'time':
        sorted.sort((a, b) => a.departure.from.datetime - b.departure.from.datetime);
        break;
      default:
        break;
    }
    return sorted;
  }, [filteredTrains, sortBy]);

  const totalPages = Math.ceil(sortedTrains.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTrains = sortedTrains.slice(startIndex, startIndex + itemsPerPage);
  
  const getPaginationItems = (current, total) => {
    if (total <= 3) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    return [1, 2, 3, '...', total];
  };

  const sortOptions = [
    { value: 'time', label: 'времени' },
    { value: 'price', label: 'стоимости' },
    { value: 'duration', label: 'длительности' }
  ];

  return (
    <div className={styles['search-results']}>
      <div className={styles['search-header']}>
        <h2>найдено {filteredTrains.length}</h2>
        <div className={styles['sort-controls']}>
          <span>сортировать по</span>
          <CustomSelect
            options={sortOptions}
            value={sortBy}
            onChange={onSortChange}
          />
          <span>показывать по: </span>
          <div className={styles['page-size-buttons']}>
            {[5, 10, 20].map(size => (
              <button
                key={size}
                className={`${styles['page-size-button']} ${itemsPerPage === size ? styles['active'] : ''}`}
                onClick={() => onItemsPerPageChange(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={styles['train-list']}>
        {paginatedTrains.map((item) => {
          const key = `${item.departure._id}_${item.arrival?._id || 'none'}`;
          return <TrainCard key={key} train={item} />;
        })}
      </div>
      {totalPages > 1 && (
        <div className={styles['pagination']}>
          <button
            className={styles['pagination-button']}
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <span className={styles['pagination-arrow']}>←</span>
          </button>
          {getPaginationItems(currentPage, totalPages).map((item, idx) => (
            <button
              key={idx}
              className={`${styles['pagination-button']} ${currentPage === item ? styles['active'] : ''}`}
              onClick={() => typeof item === 'number' && onPageChange(item)}
              disabled={item === '...'}
            >
              {item}
            </button>
          ))}
          <button
            className={styles['pagination-button']}
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <span className={styles['pagination-arrow']}>→</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchResults;