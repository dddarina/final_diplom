import React, { useState } from 'react';
import styles from './ServiceIcon.module.scss';

import acDefault from '../../assets/ac-default.svg';
import acActive from '../../assets/ac-default.svg';   
import acIncluded from '../../assets/ac-included.svg';
import acHover from '../../assets/ac-default.svg';

import wifiDefault from '../../assets/wifi-default.svg';
import wifiActive from '../../assets/wifi-icon.svg';
import wifiIncluded from '../../assets/wifi-included.svg';
import wifiHover from '../../assets/wifi-default.svg';

import linensDefault from '../../assets/linens-default.svg';
import linensActive from '../../assets/linens-active.svg';
import linensIncluded from '../../assets/linens-included.svg';
import linensHover from '../../assets/linens-default.svg';

import mealDefault from '../../assets/coffee-default.svg';
import mealActive from '../../assets/coffee-icon.svg';
import mealIncluded from '../../assets/coffee-included.svg';
import mealHover from '../../assets/coffee-default.svg';

const iconMap = {
    conditioner: {
        default: acDefault,
        active: acActive,
        included: acIncluded,
        hover: acHover,
    },
    wifi: {
        default: wifiDefault,
        active: wifiActive,
        included: wifiIncluded,
        hover: wifiHover,
    },
    linens: {
        default: linensDefault,
        active: linensActive,
        included: linensIncluded,
        hover: linensHover,
    },
    meal: {
        default: mealDefault,
        active: mealActive,
        included: mealIncluded,
        hover: mealHover,
    },
};

const ServiceIcon = ({ 
    type, 
    active = false, 
    included = false, 
    disabled = false, 
    onClick, 
    className = '',
    tooltip = ''
}) => {
    const [hover, setHover] = useState(false);
    
    let state = 'default';
    if (disabled) state = 'disabled';
    else if (active) state = 'active';
    else if (included) state = 'included';
    else if (hover) state = 'hover';
    
    const src = iconMap[type]?.[state] || iconMap[type]?.default;
    if (!src) return null;
    
    let iconClass = styles['service-icon'];
    if (active) iconClass += ` ${styles['active-service']}`;
    if (included) iconClass += ` ${styles['service-included']}`;
    if (disabled) iconClass += ` ${styles['service-disabled']}`;
    if (hover && !disabled) iconClass += ` ${styles['service-hover']}`;
    
    return (
        <div
            className={`${iconClass} ${className}`}
            onMouseEnter={() => !disabled && setHover(true)}
            onMouseLeave={() => setHover(false)}
            onClick={!disabled ? onClick : undefined}
            style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
        >
            <img src={src} alt={type} />
            {tooltip && hover && !disabled && (
                <span className={styles.tooltip}>{tooltip}</span>
            )}
        </div>
    );
};

export default ServiceIcon;