
import { useState, useEffect } from 'react'
import axios from 'axios'

const CountryDetail = ({ country }) => {
  const [weather, setWeather] = useState(null)

  const capital = country.capital?.[0]
  const apiKey = import.meta.env.VITE_SOME_KEY

  useEffect(() => {
    if (!capital || !apiKey) return

    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          capital
        )}&appid=${apiKey}&units=metric`
      )
      .then((response) => {
        setWeather(response.data)
      })
      .catch(() => {
        setWeather(null)
      })
  }, [capital, apiKey])

  return (
    <div>
      <h1>{country.name.common}</h1>

      <div>capital {capital || 'N/A'}</div>
      <div>area {country.area}</div>

      <h3>languages:</h3>
      <ul>
        {Object.values(country.languages || {}).map((lang) => (
          <li key={lang}>{lang}</li>
        ))}
      </ul>

      <img
        src={country.flags.png}
        alt={country.flags.alt || `Flag of ${country.name.common}`}
        width="160"
      />

      {weather && (
        <div>
          <h2>Weather in {capital}</h2>

          <div>temperature {weather.main.temp} Celsius</div>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />

          <div>wind {weather.wind.speed} m/s</div>
        </div>
      )}
    </div>
  )
}

export default CountryDetail
