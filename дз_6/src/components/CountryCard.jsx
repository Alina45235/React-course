import React from 'react'
import { Link } from 'react-router-dom'
import styles from './CountryCard.module.css'

const CountryCard = ({ country }) => {
  const { id, name, media } = country
  const flagUrl = media?.flag || 'https://via.placeholder.com/300x180?text=No+Flag'

  return (
    <Link to={`/country/${id}`} className={styles.cardLink}>
      <div className={styles.card}>
        <img src={flagUrl} alt={`Флаг ${name}`} className={styles.flag} />
        <h3 className={styles.countryName}>{name}</h3>
      </div>
    </Link>
  )
}

export default CountryCard