import { API_BASE_URL } from '../../pages/TrainSelection/constants';

export const formatDate = (date) => {
    if (!date) return '';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    return `${day}/${month}/${year}`;
};

export const capitalizeEachWord = (str) => {
    if (!str) return '';
    const parts = str.split(/([ -])/);
    return parts.map(part => {
        if (part === ' ' || part === '-') return part;
        if (part.length === 0) return part;
        return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
    }).join('');
};

export const fetchSuggestions = async (query, setSuggestions, setLoading) => {
    setLoading(true);
    try {
        const response = await fetch(`${API_BASE_URL}/routes/cities?name=${encodeURIComponent(query)}`);
        const data = await response.json();
        setSuggestions(data || []);
    } catch (error) {
        console.error('Ошибка загрузки городов:', error);
    } finally {
        setLoading(false);
    }
};

export const loadFromSession = (key, setter) => {
    const saved = sessionStorage.getItem(key);
    if (saved) setter(new Date(saved));
};

export const saveToSession = (key, value) => {
    if (value) sessionStorage.setItem(key, value);
    else sessionStorage.removeItem(key);
};