import { useState, useEffect } from 'react';

const API_BASE_URL = 'https://students.netoservices.ru/fe-diplom';

const capitalizeEachWord = (str) => {
  if (!str) return '';
  const parts = str.split(/([ -])/);
  return parts.map(part => {
    if (part === ' ' || part === '-') return part;
    if (part.length === 0) return part;
    return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
  }).join('');
};

const fetchSuggestions = async (query) => {
  if (!query || query.length < 2) return [];
  try {
    const response = await fetch(`${API_BASE_URL}/routes/cities?name=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data || [];
  } catch (error) {
    console.error('Ошибка загрузки городов:', error);
    return [];
  }
};

const useCityAutocomplete = (initialValue = '') => {
  const [value, setValue] = useState(initialValue);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (value.length >= 2) {
        setLoading(true);
        fetchSuggestions(value).then(data => {
          setSuggestions(data);
          setLoading(false);
        });
      } else {
        setSuggestions([]);
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [value]);

  const handleChange = (rawValue) => {
    const formatted = capitalizeEachWord(rawValue);
    setValue(formatted);
  };

  const handleSelect = (cityName) => {
    const formatted = capitalizeEachWord(cityName);
    setValue(formatted);
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleBlur = () => {
    setValue(prev => capitalizeEachWord(prev));
    setShowSuggestions(false);
  };

  return {
    value,
    setValue: handleChange,
    suggestions,
    loading,
    showSuggestions,
    setShowSuggestions,
    handleSelect,
    handleBlur,
  };
};

export default useCityAutocomplete;