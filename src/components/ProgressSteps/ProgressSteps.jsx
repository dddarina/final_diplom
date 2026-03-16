import React from 'react';
import styles from './ProgressSteps.module.scss';

const ProgressSteps = ({ activeStep = 0 }) => {
  const steps = [
    { number: 1, label: 'Билеты' },
    { number: 2, label: 'Пассажиры' },
    { number: 3, label: 'Оплата' },
    { number: 4, label: 'Проверка' },
  ];

  return (
    <div className={styles.steps}>
      {steps.map((step, index) => {
        const isCompleted = index < activeStep;   
        const isActive = index === activeStep;    
        return (
          <div
            key={step.number}
            className={`${styles.step} ${isCompleted ? styles.completed : ''} ${
              isActive ? styles.active : ''
            } ${index === steps.length - 1 ? styles.last : ''}`}
          >
            <div className={styles.stepContent}>
              <span className={styles.circle}>{step.number}</span>
              <span className={styles.label}>{step.label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProgressSteps;