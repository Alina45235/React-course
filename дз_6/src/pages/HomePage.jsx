import React, { useState, useEffect } from 'react'
import CountryCard from '../components/CountryCard'
import styles from './HomePage.module.css'

function HomePage() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch('https://api.sampleapis.com/countries/countries')
        if (!response.ok) throw new Error('Ошибка загрузки')
        const data = await response.json()
        // Фильтруем страны, у которых есть имя и флаг
        const validCountries = data.filter(c => c.name && c.name.trim() !== '' && c.media?.flag)
        setCountries(validCountries)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchCountries()
  }, [])

  if (loading) return <div className="container loading">Загрузка стран...</div>
  if (error) return <div className="container error">Ошибка: {error}</div>

  return (
    <div className="container">
      <h1 className={styles.title}>🌍 Страны мира</h1>
      <div className={styles.grid}>
        {countries.map(country => (
          <CountryCard key={country.id} country={country} />
        ))}
      </div>
    </div>
  )
}

export default HomePage