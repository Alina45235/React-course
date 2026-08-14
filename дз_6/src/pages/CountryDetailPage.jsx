import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import styles from './CountryDetailPage.module.css'

function CountryDetailPage() {
  const { id } = useParams()
  const [country, setCountry] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCountry = async () => {
      try {
        const response = await fetch(`https://api.sampleapis.com/countries/countries/${id}`)
        if (!response.ok) throw new Error('Страна не найдена')
        const data = await response.json()
        if (!data.name) throw new Error('Некорректные данные')
        setCountry(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchCountry()
  }, [id])

  if (loading) return <div className="container loading">Загрузка деталей...</div>
  if (error) return <div className="container error">Ошибка: {error}</div>
  if (!country) return <div className="container error">Нет данных</div>

  const { name, media, capital, phone, population } = country
  const emblemUrl = media?.emblem || 'https://via.placeholder.com/200x200?text=No+Coat+of+Arms'
  const flagUrl = media?.flag || 'https://via.placeholder.com/400x250?text=No+Flag'

  return (
    <div className="container">
      <Link to="/" className={styles.backButton}>← На главную</Link>
      <div className={styles.detailCard}>
        <div className={styles.flagSection}>
          <img src={flagUrl} alt={`Флаг ${name}`} className={styles.flagLarge} />
        </div>
        <div className={styles.infoSection}>
          <h1 className={styles.countryName}>{name}</h1>
          <div className={styles.emblemContainer}>
            <img src={emblemUrl} alt={`Герб ${name}`} className={styles.emblem} />
          </div>
          <div className={styles.detailsList}>
            <p><span className={styles.label}>Столица:</span> {capital || 'нет данных'}</p>
            <p><span className={styles.label}>Телефонный код:</span> {phone || 'нет данных'}</p>
            <p><span className={styles.label}>Население:</span> {population ? population.toLocaleString() : 'нет данных'}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CountryDetailPage