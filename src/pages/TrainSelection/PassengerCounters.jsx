import styles from './TrainSelection.module.scss';

const PassengerCounters = ({
    adults,
    children,
    infants,
    adultsError,
    childrenError,
    infantsError,
    onAdultsChange,
    onChildrenChange,
    onInfantsChange,
    onAdultsBlur,
    onChildrenBlur,
    onInfantsBlur,
    MAX_ADULTS
}) => {
    return (
        <>
            <h2 className={styles['counters-title']}>Количество билетов</h2>
            <div className={styles['passenger-counters']}>
                <div className={styles['counter-wrapper']}>
                    <div className={styles['counter']}>
                        <span className={styles['counter-label']}>Взрослых —</span>
                        <input
                            type="number"
                            value={adults}
                            onChange={onAdultsChange}
                            onBlur={onAdultsBlur}
                            className={styles['counter-input']}
                        />
                        {adultsError && <div className={styles['error-message']}>{adultsError}</div>}
                    </div>
                    {!adultsError && Number(adults) >= 1 && Number(adults) < MAX_ADULTS && (
                        <div className={styles['hint']}>Можно добавить ещё {MAX_ADULTS - Number(adults)} взрослых</div>
                    )}
                </div>

                <div className={styles['counter-wrapper']}>
                    <div className={styles['counter']}>
                        <span className={styles['counter-label']}>Детских —</span>
                        <input
                            type="number"
                            value={children}
                            onChange={onChildrenChange}
                            onBlur={onChildrenBlur}
                            className={styles['counter-input']}
                        />
                        {childrenError && <div className={styles['error-message']}>{childrenError}</div>}
                    </div>
                    {!childrenError && Number(children) >= 0 && Number(children) < Number(adults) * 2 && (
                        <div className={styles['hint']}>Можно добавить ещё {Number(adults) * 2 - Number(children)} детей</div>
                    )}
                    {!childrenError && Number(children) > 0 && (
                        <div className={styles['subhint']}>Своё место в вагоне, как у взрослых, но дешевле в среднем на 50-65%</div>
                    )}
                </div>

                <div className={styles['counter-wrapper']}>
                    <div className={styles['counter']}>
                        <span className={styles['counter-label']}>Детских «без места» —</span>
                        <input
                            type="number"
                            value={infants}
                            onChange={onInfantsChange}
                            onBlur={onInfantsBlur}
                            className={styles['counter-input']}
                        />
                        {infantsError && <div className={styles['error-message']}>{infantsError}</div>}
                    </div>
                    {!infantsError && Number(infants) >= 0 && Number(infants) < Number(adults) && (
                        <div className={styles['hint']}>Можно добавить ещё {Number(adults) - Number(infants)} детей до 5 лет</div>
                    )}
                </div>
            </div>
        </>
    );
};

export default PassengerCounters;