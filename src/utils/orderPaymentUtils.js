export const validatePhone = (phone) => {
    const digits = phone.replace(/\D/g, '');
    return digits.length >= 10;
};

export const formatPhone = (value) => {
    let digits = value.replace(/\D/g, '');
    if (digits.length > 11) digits = digits.slice(0, 11);
    if (digits.length === 0) return '';
    let number = digits;
    if (digits[0] === '7' || digits[0] === '8') number = digits.slice(1);
    let result = '+7';
    if (number.length > 0) result += ' (' + number.slice(0, 3);
    if (number.length > 3) result += ') ' + number.slice(3, 6);
    if (number.length > 6) result += '-' + number.slice(6, 8);
    if (number.length > 8) result += '-' + number.slice(8, 10);
    return result;
};

export const validateEmail = (email) => {
    if (!email) return true;
    return /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/.test(email);
};