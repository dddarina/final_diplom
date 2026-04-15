import React, { useState, useRef, useEffect } from 'react';
import styles from './CustomSelect.module.scss'; 

const CustomSelect = ({ options, value, onChange, placeholder = 'Выберите' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);

    const selectedOption = options.find(opt => opt.value === value);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (optionValue) => {
        onChange(optionValue);
        setIsOpen(false);
    };

    return (
        <div className={styles.custom_select} ref={containerRef}>
            <div
                className={`${styles.select_header} ${isOpen ? styles.open : ''}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className={styles.selected_value}>
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                <span className={`${styles.arrow} ${isOpen ? styles.up : ''}`}></span>
            </div>
            {isOpen && (
                <ul className={styles.select_list}>
                    {options.map(option => (
                        <li
                            key={option.value}
                            className={`${styles.select_option} ${option.value === value ? styles.active : ''}`}
                            onClick={() => handleSelect(option.value)}
                        >
                            {option.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default CustomSelect;