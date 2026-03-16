import React from 'react';
import styles from './TrainSelection.module.scss';

const ServiceCheckbox = ({ label, price, included, checked, onChange }) => {
    const finalPrice = included ? 0 : price;
    return (
        <label className={styles.service}>
            <input
                type="checkbox"
                checked={checked}
                onChange={onChange}
                disabled={included}
            />
            <span>{label}</span>
            {finalPrice > 0 && <span className={styles.servicePrice}>+{finalPrice} ₽</span>}
            {included && <span className={styles.serviceIncluded}>(включено)</span>}
        </label>
    );
};

export default ServiceCheckbox;