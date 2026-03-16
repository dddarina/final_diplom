import React from 'react';
import styles from './LoadingScreen.module.scss';
import trainIcon from '../../assets/train-icon.svg';

const LoadingScreen = ({ 
  text = 'ИДЕТ ПОИСК', 
  lineColor = '#FCDC9D', 
  icon = trainIcon, 
  fullScreen = false 
}) => {
  return (
    <div className={`${styles.loadingContainer} ${fullScreen ? styles.fullScreen : ''}`}>
      <div className={styles.centerContent}>
        <h1 className={styles.title}>{text}</h1>
      </div>

      <div className={styles.trainMoving} style={{ backgroundImage: `url(${icon})` }}></div>
      <div className={styles.lineMoving} style={{ backgroundColor: lineColor }}></div>
    </div>
  );
};

export default LoadingScreen;