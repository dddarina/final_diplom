import React from 'react';
import styles from './Popup.module.scss';
import errorIcon from '../../assets/error-icon.png'; 

const Popup = ({ message, onClose }) => {
    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
                <div className={styles.iconContainer}>
                    <img src={errorIcon} alt="!" className={styles.icon} />
                </div>
                <div className={styles.messageContainer}>
                    <p className={styles.message}>{message}</p>
                </div>
                <div className={styles.buttonContainer}>
                    <button className={styles.button} onClick={onClose}>Понятно</button>
                </div>
            </div>
        </div>
    );
};

export default Popup;