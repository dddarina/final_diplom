import styles from './TrainSelection.module.scss';
import trainIcon from '../../assets/train-seats.svg';
import arrowIcon from '../../assets/arrow-card.svg';
import clockIcon from '../../assets/clock.svg';
import yellowIcon from '../../assets/yellow-arrow-card.svg';
import { formatCityName, formatTime, pluralize } from './utils';

const TrainInfoBlock = ({ info }) => {
    if (!info) return null;

    const duration = {
        hours: Math.floor(info.duration / 3600),
        minutes: Math.floor((info.duration % 3600) / 60)
    };

    return (
        <div className={styles['train-info']}>
            <div className={styles['train-info-left']}>
                <div className={styles['train-icon']}>
                    <img src={trainIcon} alt="поезд" />
                </div>
                <div className={styles['train-details']}>
                    <div className={styles['train-name']}>{info.train?.name || 'Поезд'}</div>
                    <div className={styles['route-vertical']}>
                        <div className={styles['from-city']}>
                            <span className={styles['city']}>{formatCityName(info.from?.city?.name)}</span>
                            <img src={arrowIcon} alt="→" className={styles['route-arrow']} />
                        </div>
                        <span className={styles['city']}>{formatCityName(info.to?.city?.name)}</span>
                    </div>
                </div>
            </div>

            <div className={styles['train-info-center']}>
                <div className={styles['direction-item']}>
                    <div className={styles['direction-time']}>{formatTime(info.from?.datetime)}</div>
                    <div className={styles['direction-city']}>{formatCityName(info.from?.city?.name)}</div>
                    <div className={styles['direction-station']}>{info.from?.railway_station_name}</div>
                </div>
                <div className={styles['direction-arrow']}>
                    <img src={yellowIcon} alt="→" />
                </div>
                <div className={styles['direction-item']}>
                    <div className={styles['direction-time']}>{formatTime(info.to?.datetime)}</div>
                    <div className={styles['direction-city']}>{formatCityName(info.to?.city?.name)}</div>
                    <div className={styles['direction-station']}>{info.to?.railway_station_name}</div>
                </div>
            </div>

            <div className={styles['train-info-right']}>
                <div className={styles['duration-icon']}>
                    <img src={clockIcon} alt="длительность" />
                </div>
                <div className={styles['duration-text']}>
                    <div className={styles['duration-hours']}>
                        {duration.hours} {pluralize(duration.hours, ['час', 'часа', 'часов'])}
                    </div>
                    <div className={styles['duration-minutes']}>
                        {duration.minutes} {pluralize(duration.minutes, ['минута', 'минуты', 'минут'])}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrainInfoBlock;