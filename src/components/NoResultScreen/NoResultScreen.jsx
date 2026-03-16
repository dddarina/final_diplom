import React from 'react';
import styles from './NoResultScreen.module.scss';
import trainIcon from '../../assets/train-icon.svg';

const NoResultsScreen = () => {
  return (
    <div className={styles.noResultsContainer}>
      <div className={styles.content}>
        <h2 className={styles.title}>К сожалению, билетов на эти даты нет...</h2>
      </div>

      <div className={styles.trainNoResults} style={{ backgroundImage: `url(${trainIcon})` }}></div>

      <div className={styles.lineNoResults} style={{ backgroundColor: '#FCDC9D' }}></div>
    </div>
  );
};

export default NoResultsScreen;