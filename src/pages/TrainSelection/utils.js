export const formatTime = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
};

export const extractWagonNumber = (name) => {
    if (!name) return '';
    const match = name.match(/\d+/);
    return match ? match[0] : name;
};

export const formatCityName = (name) => {
    if (!name) return '';
    return name
        .toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};

export const pluralize = (number, titles) => {
    const cases = [2, 0, 1, 1, 1, 2];
    return titles[
        number % 100 > 4 && number % 100 < 20
            ? 2
            : cases[Math.min(number % 10, 5)]
    ];
};

export const pluralizePeople = (count) => {
    const titles = ['человек', 'человека', 'человек'];
    const cases = [2, 0, 1, 1, 1, 2];
    return titles[
        count % 100 > 4 && count % 100 < 20 ? 2 : cases[Math.min(count % 10, 5)]
    ];
};

export const formatDuration = (seconds) => {
    if (!seconds) return '';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const hoursStr = `${hours} ${pluralize(hours, ['час', 'часа', 'часов'])}`;
    const minutesStr = `${minutes} ${pluralize(minutes, ['минута', 'минуты', 'минут'])}`;
    return `${hoursStr} ${minutesStr}`;
};

export const getCarriageTypeName = (classType) => {
    const map = {
        first: 'Люкс',
        second: 'Купе',
        third: 'Плацкарт',
        fourth: 'Сидячий',
        lux: 'Люкс',
        compartment: 'Купе',
        open: 'Плацкарт',
        seat: 'Сидячий',
    };
    return map[classType] || classType;
};

export const getDurationParts = (seconds) => {
    if (!seconds) return { hours: 0, minutes: 0 };
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return { hours, minutes };
};

export const getSeatPrice = (carriage, seatIndex) => {
    if (carriage.price && carriage.price > 0) return carriage.price;

    const classType = carriage.class_type;
    const totalSeats = carriage.seats?.length || 0; 

    if (classType === 'third') {
        if (carriage.side_price && seatIndex >= 37) {
            return carriage.side_price;
        }
        if (seatIndex % 2 === 0) {
            return carriage.bottom_price || carriage.price || 0;
        } else {
            return carriage.top_price || carriage.price || 0;
        }
    }

    if (classType === 'second') {
        if (seatIndex % 2 === 0) {
            return carriage.bottom_price || carriage.price || 0;
        } else {
            return carriage.top_price || carriage.price || 0;
        }
    }

    if (classType === 'first') {
        return carriage.bottom_price || carriage.price || 0;
    }

    return carriage.price || 0;
};