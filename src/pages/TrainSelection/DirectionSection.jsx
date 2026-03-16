import React from 'react';
import styles from './TrainSelection.module.scss';
import Coach from './Coach';
import { extractWagonNumber } from './utils';

const DirectionSection = ({
    directionId,
    carriages,
    selectedSeats,
    services,
    onSeatClick,
    onServiceChange,
    totalPassengers,
    wagonServices,
    onToggleWagonService,
    totalOccupiedSeats
}) => {
    return (
        <div className={styles['direction-section']}>
            {carriages.map(item => (
                <div key={item.coach._id} className={styles['wagon-container']}>
                    <div className={styles['wagon-numbers']}>
                        <span>Вагоны</span>
                        <div className={styles['wagon-list']}>
                            {carriages.map(innerItem => {
                                const isActive = innerItem.coach._id === item.coach._id;
                                return (
                                    <button
                                        key={innerItem.coach._id}
                                        className={`${styles['wagon-number']} ${isActive ? styles['active'] : ''}`}
                                    >
                                        {extractWagonNumber(innerItem.coach.name)}
                                    </button>
                                );
                            })}
                        </div>
                        <span className={styles['wagon-direction']}>
                            Нумерация вагонов начинается с головы поезда
                        </span>
                    </div>

                    <Coach
                        directionId={directionId}
                        carriage={item.coach}
                        seats={item.seats}
                        selectedSeats={selectedSeats}
                        services={services}
                        onSeatClick={onSeatClick}
                        onServiceChange={onServiceChange}
                        wagonServices={wagonServices}
                        onToggleWagonService={onToggleWagonService}
                        totalOccupiedSeats={totalOccupiedSeats}
                    />
                </div>
            ))}
        </div>
    );
};

export default DirectionSection;