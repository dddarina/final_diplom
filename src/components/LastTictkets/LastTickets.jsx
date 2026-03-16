import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './LastTickets.module.scss';
import wifiIcon from '../../assets/wifi-icon.svg';
import expressIcon from '../../assets/express-icon.svg';
import coffeeCupIcon from '../../assets/coffee-cup.svg';
import coffeeLineIcon from '../../assets/coffee-line.svg';
import rubleIcon from '../../assets/ruble-sign.svg';

const API_BASE_URL = 'https://students.netoservices.ru/fe-diplom';

const formatCityName = (name) => {
  if (!name) return '';
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
};

const CoffeeIcon = () => (
  <div className={styles.coffee_icon}>
    <img src={coffeeCupIcon} alt="Питание" className={styles.coffee_cup} />
    <img src={coffeeLineIcon} alt="" className={styles.coffee_line} />
  </div>
);

const LastTickets = () => {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLastTickets = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/routes/last`);
        if (!response.ok) {
          if (response.status === 404) {
            setTickets([]);
          } else {
            throw new Error(`Ошибка загрузки: ${response.status}`);
          }
        } else {
          const data = await response.json();
          setTickets(data || []);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchLastTickets();
  }, []);

  const handleTicketClick = (ticket) => {
    const departure = ticket.departure || ticket;
    if (!departure) return;

    const fromCityId = departure.from?.city?._id;
    const toCityId = departure.to?.city?._id;
    const fromCityName = departure.from?.city?.name || '';
    const toCityName = departure.to?.city?.name || '';
    const timestamp = departure.from?.datetime;
    if (!fromCityId || !toCityId || !timestamp) return;

    const date = new Date(timestamp * 1000);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const dateStart = `${year}-${month}-${day}`;

    const params = new URLSearchParams({
      from_city_id: fromCityId,
      to_city_id: toCityId,
      from_city_name: fromCityName,
      to_city_name: toCityName,
      date_start: dateStart,
    });

    if (ticket.arrival) {
      const arrivalTimestamp = ticket.arrival.from?.datetime;
      if (arrivalTimestamp) {
        const arrivalDate = new Date(arrivalTimestamp * 1000);
        const yearArr = arrivalDate.getFullYear();
        const monthArr = String(arrivalDate.getMonth() + 1).padStart(2, '0');
        const dayArr = String(arrivalDate.getDate()).padStart(2, '0');
        params.append('date_end', `${yearArr}-${monthArr}-${dayArr}`);
      }
    }

    navigate(`/search?${params.toString()}`);
  };

  if (loading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>Не удалось загрузить</div>;
  if (!tickets.length) return null;

  return (
    <aside className={styles.last_tickets}>
      <h3 className={styles.title}>Последние билеты</h3>
      <div className={styles.tickets_list}>
        {tickets.slice(0, 3).map((ticket, index) => {

          const departure = ticket.departure || ticket;
          if (!departure) return null;
          const fromCity = formatCityName(departure.from?.city?.name || '');
          const toCity = formatCityName(departure.to?.city?.name || '');
          const fromStation = departure.from?.railway_station_name || '';
          const toStation = departure.to?.railway_station_name || '';
          const price = departure.min_price || 0;
          const haveWifi = departure.have_wifi;
          const isExpress = departure.is_express;

          return (
            <div
              key={departure._id || index}
              className={styles.ticket_card}
              onClick={() => handleTicketClick(ticket)}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.cities}>
                <span className={styles.city_left}>{fromCity}</span>
                <span className={styles.city_right}>{toCity}</span>
              </div>
              <div className={styles.stations}>
                <span>{fromStation}</span>
                <span>{toStation}</span>
              </div>
              <div className={styles.ticket_footer}>
                <div className={styles.amenities}>
                  {haveWifi && <img src={wifiIcon} alt="Wi-Fi" className={styles.amenity_icon} />}
                  {isExpress && <img src={expressIcon} alt="Экспресс" className={styles.amenity_icon} />}
                  <CoffeeIcon />
                </div>
                <div className={styles.price}>
                  <span className={styles.price_span}>от</span> {price.toLocaleString('ru-RU')} <img src={rubleIcon} alt="₽" className={styles.ruble_icon} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default LastTickets;