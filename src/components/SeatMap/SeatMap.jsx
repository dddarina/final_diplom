import styles from './SeatMap.module.scss';

export const getSeatType = (seatIndex, classType, totalSeats) => {
    if (classType === 'third') {
        if (seatIndex <= 36) return (seatIndex % 2 === 0) ? 'top' : 'bottom';
        else return 'side';
    }
    if (classType === 'second') {
        const mod = (seatIndex - 1) % 4;
        return (mod === 0 || mod === 1) ? 'bottom' : 'top';
    }
    if (classType === 'first') return 'bottom';
    return 'standard';
};

const SeatMap = ({ classType, seats, selectedSeats, onSeatClick, directionId, carriageId, carriage }) => {
    const seatsMap = seats.reduce((acc, seat) => {
        acc[seat.index] = seat.available;
        return acc;
    }, {});

    const isSelected = (seatIndex) => {
        return selectedSeats.some(s => s.key === `${directionId}-${carriageId}-${seatIndex}`);
    };

    const handleClick = (seatIndex) => {
        if (!seatsMap[seatIndex]) return;
        onSeatClick(directionId, carriage, { index: seatIndex, available: true });
    };

    if (classType === 'second') {
        const coupeCount = Math.ceil(seats.length / 4);
        const coupes = [];
        for (let c = 0; c < coupeCount; c++) {
            const baseIdx = c * 4;
            const seatsInCoupe = [baseIdx + 1, baseIdx + 2, baseIdx + 3, baseIdx + 4].filter(i => i <= seats.length);
            const leftSeats = seatsInCoupe.filter(i => (i - 1) % 4 === 0 || (i - 1) % 4 === 1);
            const rightSeats = seatsInCoupe.filter(i => (i - 1) % 4 === 2 || (i - 1) % 4 === 3);

            coupes.push(
                <div key={c} className={styles.coupe}>
                    <div className={styles.seatColumn}>
                        {leftSeats.map(seatIdx => {
                            const type = getSeatType(seatIdx, classType, seats.length);
                            const isTop = type === 'top';
                            return (
                                <div
                                    key={seatIdx}
                                    className={`${styles.seat} ${isTop ? styles.topSeat : styles.bottomSeat} ${!seatsMap[seatIdx] ? styles.booked : ''} ${isSelected(seatIdx) ? styles.selected : ''}`}
                                    onClick={() => handleClick(seatIdx)}
                                >
                                    {seatIdx}
                                </div>
                            );
                        })}
                    </div>
                    <div className={styles.seatColumn}>
                        {rightSeats.map(seatIdx => {
                            const type = getSeatType(seatIdx, classType, seats.length);
                            const isTop = type === 'top';
                            return (
                                <div
                                    key={seatIdx}
                                    className={`${styles.seat} ${isTop ? styles.topSeat : styles.bottomSeat} ${!seatsMap[seatIdx] ? styles.booked : ''} ${isSelected(seatIdx) ? styles.selected : ''}`}
                                    onClick={() => handleClick(seatIdx)}
                                >
                                    {seatIdx}
                                </div>
                            );
                        })}
                    </div>
                </div>
            );
        }
        return <div className={styles.coupeContainer}>{coupes}</div>;
    }
    if (classType === 'third') {
        const mainSeatsCount = Math.min(36, seats.length);
        const coupeCount = mainSeatsCount / 4;
        const coupes = [];

        for (let c = 0; c < coupeCount; c++) {
            const base = c * 4;
            const leftBottom = base + 1;
            const leftTop = base + 2;
            const rightBottom = base + 3;
            const rightTop = base + 4;

            coupes.push(
                <div key={c} className={styles.coupeBlock}>
                    <div className={styles.coupeColumn}>
                        <div
                            className={`${styles.seat} ${styles.bottomSeat} ${!seatsMap[leftBottom] ? styles.booked : ''} ${isSelected(leftBottom) ? styles.selected : ''}`}
                            onClick={() => handleClick(leftBottom)}
                        >
                            {leftBottom}
                        </div>
                        <div
                            className={`${styles.seat} ${styles.topSeat} ${!seatsMap[leftTop] ? styles.booked : ''} ${isSelected(leftTop) ? styles.selected : ''}`}
                            onClick={() => handleClick(leftTop)}
                        >
                            {leftTop}
                        </div>
                    </div>
                    <div className={styles.coupeColumn}>
                        <div
                            className={`${styles.seat} ${styles.bottomSeat} ${!seatsMap[rightBottom] ? styles.booked : ''} ${isSelected(rightBottom) ? styles.selected : ''}`}
                            onClick={() => handleClick(rightBottom)}
                        >
                            {rightBottom}
                        </div>
                        <div
                            className={`${styles.seat} ${styles.topSeat} ${!seatsMap[rightTop] ? styles.booked : ''} ${isSelected(rightTop) ? styles.selected : ''}`}
                            onClick={() => handleClick(rightTop)}
                        >
                            {rightTop}
                        </div>
                    </div>
                </div>
            );
        }

        const sideSeatsList = [];
        for (let i = 37; i <= seats.length; i++) {
            sideSeatsList.push(
                <div
                    key={i}
                    className={`${styles.seat} ${styles.sideSeat} ${!seatsMap[i] ? styles.booked : ''} ${isSelected(i) ? styles.selected : ''}`}
                    onClick={() => handleClick(i)}
                >
                    {i}
                </div>
            );
        }

        return (
            <div className={styles.platzkartWrapper}>
                <div className={styles.coupesGrid}>{coupes}</div>
                {sideSeatsList.length > 0 && (
                    <div className={styles.sideSeatsArea}>
                        <div className={styles.sideSeatsLabel}>Боковые места</div>
                        <div className={styles.sideSeatsGrid}>{sideSeatsList}</div>
                    </div>
                )}
            </div>
        );
    }

    if (classType === 'fourth') {
        const seatsPerRow = 4;
        const rows = Math.ceil(seats.length / seatsPerRow);
        const rowsJSX = [];

        for (let r = 0; r < rows; r++) {
            const start = r * seatsPerRow + 1;
            const rowSeats = [];
            for (let i = 0; i < seatsPerRow; i++) {
                const idx = start + i;
                if (idx > seats.length) break;
                rowSeats.push(
                    <div
                        key={idx}
                        className={`${styles.seat} ${styles.standardSeat} ${!seatsMap[idx] ? styles.booked : ''} ${isSelected(idx) ? styles.selected : ''}`}
                        onClick={() => handleClick(idx)}
                    >
                        {idx}
                    </div>
                );
            }
            const block1 = rowSeats.slice(0, 2);
            const block2 = rowSeats.slice(2, 4);
            rowsJSX.push(
                <div key={r} className={styles.sittingRow}>
                    <div className={styles.seatPair}>{block1}</div>
                    <div className={styles.seatPair}>{block2}</div>
                </div>
            );
        }

        return <div className={styles.sittingContainer}>{rowsJSX}</div>;
    }

    if (classType === 'first') {
        const compartments = [];
        for (let i = 1; i <= seats.length; i += 2) {
            const left = i;
            const right = i + 1;
            compartments.push(
                <div key={i} className={styles.luxCompartment}>
                    <div className={`${styles.seat} ${styles.bottomSeat} ${!seatsMap[left] ? styles.booked : ''} ${isSelected(left) ? styles.selected : ''}`} onClick={() => handleClick(left)}>{left}</div>
                    {right <= seats.length && (
                        <div className={`${styles.seat} ${styles.bottomSeat} ${!seatsMap[right] ? styles.booked : ''} ${isSelected(right) ? styles.selected : ''}`} onClick={() => handleClick(right)}>{right}</div>
                    )}
                </div>
            );
        }
        return <div className={styles.luxContainer}>{compartments}</div>;
    }
};

export default SeatMap;