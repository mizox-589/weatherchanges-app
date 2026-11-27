import React from 'react';
import { useState } from 'react';
import DateJours from './DateJours';

export default function Sidebar(props) {
  // Récupération de l'icône météo en fonction des données reçues de l'API
  const icon = props.api.weather && props.api.weather[0] && props.api.weather[0].icon ?
    `http://openweathermap.org/img/wn/${props.api.weather[0].icon}.png` : null;

  // Gestion de l'état de la valeur de l'entrée de recherche
  const [inputValue, setInputValue] = useState('');

  // Fonction pour mettre à jour la valeur de l'entrée de recherche lorsqu'elle change
  const changecity = (e) => {
    e.preventDefault();
    setInputValue(e.target.value);
  };

  // Fonction pour déclencher la recherche lorsque l'utilisateur appuie sur le bouton de recherche
  const valueofcity = () => {
    props.onSearshCity(inputValue);
    setInputValue('');
  };

  return (
    <div>
      {/* Logo de la météo */}
      <div >
        <img src="lg.png" alt="logoweather" className="logoweather"/>
      </div>
      
      {/* Barre de recherche */}
      <div>
        <div className="search" >
          <input type="text" className="search-txt" placeholder="Search a city..." value={inputValue} onChange={changecity} />
          <button className="btn btn-outline-secondary search-btn" type="button" onClick={valueofcity}>
            {/* Icône de recherche */}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-search" viewBox="0 0 16 16">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Affichage des informations météo */}
      <div className="search-box">
        <div className="weather-icon">
          {/* Affichage de l'icône météo */}
          {icon && <img src={icon} alt="weathericon" className='icon'/>}
        </div>
        <div className="temperature">
          {/* Affichage de la température */}
          {props.api.main && <h1 id="temp">{Math.floor(props.api.main.temp)}</h1>}
          <span>°C</span>
        </div>
        <div>
          {/* Affichage de la date */}
          <DateJours/>
        </div>
        <div className="divider"></div>
        <div>
          {/* Affichage des informations météo supplémentaires */}
          <div className='weather-infos'>
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-cloud-sun-fill" viewBox="0 0 16 16">
              <path d="M11.473 11a4.5 4.5 0 0 0-8.72-.99A3 3 0 0 0 3 16h8.5a2.5 2.5 0 0 0 0-5z"/>
              <path d="M10.5 1.5a.5.5 0 0 0-1 0v1a.5.5 0 0 0 1 0zm3.743 1.964a.5.5 0 1 0-.707-.707l-.708.707a.5.5 0 0 0 .708.708zm-7.779-.707a.5.5 0 0 0-.707.707l.707.708a.5.5 0 1 0 .708-.708zm1.734 3.374a2 2 0 1 1 3.296 2.198q.3.423.516.898a3 3 0 1 0-4.84-3.225q.529.017 1.028.129m4.484 4.074c.6.215 1.125.59 1.522 1.072a.5.5 0 0 0 .039-.742l-.707-.707a.5.5 0 0 0-.854.377M14.5 6.5a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1z"/>
            </svg>
            {/* Description du temps */}
            {props.api.weather && <p className="infos">{props.api.weather[0].description}</p>}
          </div>
          <div className='weather-infos'>
            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" className="bi bi-patch-exclamation-fill" viewBox="0 0 16 16">
              <path d="M10.067 0.87a2.89 2.89 0 0 0-4.134 0l-.622.638-.89-.011a2.89 2.89 0 0 0-2.924 2.924l.01.89-.636.622a2.89 2.89 0 0 0 0 4.134l.637.622-.011.89a2.89 2.89 0 0 0 2.924 2.924l.89-.01.622.636a2.89 2.89 0 0 0 4.134 0l.622-.637.89.011a2.89 2.89 0 0 0 2.924-2.924l-.01-.89.636-.622a2.89 2.89 0 0 0 0-4.134l-.637-.622.011-.89a2.89 2.89 0 0 0-2.924-2.924l-.89.01zM8 4c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995A.905.905 0 0 1 8 4m.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2"/>
            </svg>
            {/* Pression atmosphérique */}
            {props.api.main && <p className="infos">{props.api.main.pressure} hpa</p>}
          </div>
        </div>
      </div>

      {/* Affichage du nom de la ville */}
      <div className="location">
          {props.api.name && props.api.sys && <p id="location">
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-geo-alt-fill" viewBox="0 0 16 16">
              <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
            </svg>
            {/* Nom de la ville et pays */}
            {props.api.name} - {props.api.sys.country}
          </p>}
      </div>
    </div>
  );
}