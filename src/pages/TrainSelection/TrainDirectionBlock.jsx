import React from 'react';
import styles from './TrainSelection.module.scss';
import DirectionSection from './DirectionSection';

const TrainDirectionBlock = ({
    carriages,
    availableTypes,
    selectedType,
    onTypeSelect,
    loading,
    directionId,
    selectedSeats,
    services,
    onSeatClick,
    onServiceChange,
    totalPassengers,
    wagonServices,
    onToggleWagonService,
    totalOccupiedSeats,
    typeIcons
}) => {
    if (carriages.length === 0 && !loading) return null;

    return (
        <>
            {carriages.length > 0 && (
                <div className={styles['carriage-type-section']}>
                    <div className={styles['carriage-type-title']}>Тип вагона</div>
                    <div className={styles['carriage-type-icons']}>
                        {typeIcons.map(({ code, icon, label }) => {
                            const isAvailable = availableTypes.includes(code);
                            const isActive = selectedType === code;
                            return (
                                <div
                                    key={code}
                                    className={`${styles['type-icon']} ${isAvailable ? styles['available'] : styles['disabled']} ${isActive ? styles['active'] : ''}`}
                                    onClick={isAvailable ? () => onTypeSelect(code) : undefined}
                                >
                                    <img src={icon} alt={label} />
                                    <span>{label}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {loading ? (
                <div>Загрузка вагонов...</div>
            ) : carriages.length > 0 ? (
                <DirectionSection
                    directionId={directionId}
                    carriages={carriages}
                    selectedSeats={selectedSeats}
                    services={services}
                    onSeatClick={onSeatClick}
                    onServiceChange={onServiceChange}
                    totalPassengers={totalPassengers}
                    wagonServices={wagonServices}
                    onToggleWagonService={onToggleWagonService}
                    totalOccupiedSeats={totalOccupiedSeats}
                />
            ) : (
                <div className={styles['no-carriages']}>Нет вагонов выбранного типа</div>
            )}
        </>
    );
};

export default TrainDirectionBlock;