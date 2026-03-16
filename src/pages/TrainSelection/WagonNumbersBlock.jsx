import styles from './TrainSelection.module.scss';
import { extractWagonNumber } from './utils';

const WagonNumbersBlock = ({ carriages, activeCoachId, onCoachToggle }) => {
    return (
        <div className={styles['wagon-numbers']}>
            <span>Вагоны</span>
            <div className={styles['wagon-list']}>
                {carriages.map((item) => (
                    <button
                        key={item.coach._id}
                        className={`${styles['wagon-number']} ${activeCoachId === item.coach._id ? styles['active'] : ''}`}
                        onClick={() => onCoachToggle(item.coach._id)}
                    >
                        {extractWagonNumber(item.coach.name)}
                    </button>
                ))}
            </div>
            <span className={styles['wagon-direction']}>Нумерация вагонов начинается с головы поезда</span>
        </div>
    );
};

export default WagonNumbersBlock;