import React, { useEffect, useRef, useState } from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import clear_icon from '../assets/clear.png'
import humidity from '../assets/humidity.png'
import wind from '../assets/wind.png'
import drizzle_icon from '../assets/drizzle.png'
import cloud_icon from '../assets/cloud.png'
import rain_icon from '../assets/rain.png'
import snow_icon from '../assets/snow.png'



const Weather = () => {

   const [weatherData, setWeatherData] = useState(false);
   const inputRef = useRef()

   const allIcons = {
      "01d": clear_icon,
      "01n": clear_icon,
      "02d": cloud_icon,
      "02n": cloud_icon,
      "03d": cloud_icon,
      "03n": cloud_icon,
      "04d": drizzle_icon,
      "04n": drizzle_icon,
      "09d": rain_icon,
      "09n": rain_icon,
      "10d": rain_icon,
      "10n": rain_icon,
      "13d": snow_icon,
      "13n": snow_icon

   }

   const search = async (city) => {
      if (city === "") {
         alert("Enter City Name");
         return
      }
      try {
         const url = `https://api.openweathermap.org/data/2.5/weather?id=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`

         const response = await fetch(url);
         console.log(response);
         const data = await response.json()
         console.log(data);

         const icon = allIcons[data.weather[0].icon] || clear_icon

         setWeatherData({
            humidity: data.main.humidity,
            windSpeed: data.wind.speed,
            temperture: Math.floor(data.main.temp),
            location: data.name,
            icon: icon
         })

      } catch (error) {
         console.log(error);
      }
   }

   useEffect(() => {
      search("Toronto");
   }, [])


   return (
      <div className='weather'>
         <div className="search-bar">
            <input ref={inputRef} type="text" placeholder='Search' />
            <img src={search_icon} alt="" onClick={() => search(inputRef.current.value)} />
         </div>
         <img className="weather-icon" src={clear_icon} alt="" />
         <p className='temperature'>{weatherData.temperture}</p>
         <p className='location'>{weatherData.location}</p>

         <div className='weather-data'>
            <div className="col">
               <img src={humidity} alt="" />
               <div>
                  <p>{weatherData.humidity}%</p>
                  <span>humidity</span>
               </div>
            </div>
            <div className="col">
               <img src={wind} alt="" />
               <div>
                  <p>{weatherData.windSpeed}km/h</p>
                  <span>wind speed</span>
               </div>
            </div>
         </div>
      </div>

   )
}

export default Weather