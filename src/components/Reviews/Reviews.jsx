import React, { useState } from 'react';
import styles from './Reviews.module.scss';
import avatar1 from '../../assets/avatar1.png';
import avatar2 from '../../assets/avatar2.png';

const Reviews = () => {
  const [currentPage, setCurrentPage] = useState(0);

  const reviews = [
    {
      id: 1,
      name: 'Екатерина Вальнова',
      text: 'Доброжелательные подсказки на всех этапах помогут правильно заполнить поля и без затруднений купить авиа или ж/д билет, даже если вы заказываете онлайн билет впервые.',
      avatar: avatar1,
    },
    {
      id: 2,
      name: 'Евгений Стрыкало',
      text: 'СМС-сопровождение до посадки. Сразу после оплаты ж/д билетов и за 3 часа до отправления мы пришлем вам СМС-напоминание о поездке.',
      avatar: avatar2,
    },
    {
      id: 3,
      name: 'Светлана Иванова',
      text: 'Очень удобный сервис, всё интуитивно понятно. Билеты всегда есть в наличии, цены приятные. Обязательно буду пользоваться ещё!',
      avatar: avatar1,
    },
  ];

  const reviewsPerPage = 2;
  const totalPages = Math.ceil(reviews.length / reviewsPerPage);
  const startIndex = currentPage * reviewsPerPage;
  const visibleReviews = reviews.slice(startIndex, startIndex + reviewsPerPage);

  return (
    <section className={styles.reviews} id="reviews">
      <div className={styles.reviewsContainer}>
        <h2 className={styles.title}>Отзывы</h2>
        <div className={styles.reviewsList}>
          {visibleReviews.map(review => (
            <div key={review.id} className={styles.reviewCard}>
              <div className={styles.avatar}>
                <img src={review.avatar} alt={review.name} />
              </div>
              <div className={styles.content}>
                <div className={styles.name}>{review.name}</div>
                <p className={styles.text}>{review.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.dots}>
          {Array.from({ length: totalPages }, (_, index) => (
            <span
              key={index}
              className={`${styles.dot} ${currentPage === index ? styles.active : ''}`}
              onClick={() => setCurrentPage(index)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;