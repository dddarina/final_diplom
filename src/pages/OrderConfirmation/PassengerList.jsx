import PassengerCard from './PassengerCard';
import styles from './OrderConfirmation.module.scss';

const PassengerList = ({ passengersData, onEdit }) => {
    return (
        <>
            {passengersData.map(passenger => (
                <PassengerCard key={passenger.id} passenger={passenger} onEdit={onEdit} />
            ))}
        </>
    );
};

export default PassengerList;