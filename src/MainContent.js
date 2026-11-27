import React from 'react';
import { useState } from 'react';
import WeatherOfToday from './WeatherOfToday';
import WeatherOfWeek from './WeatherOfWeek';

export default function MainContent(props) {
  // Déclaration de l'état pour le mode sombre
  const [isDarkMode, setIsDarkMode] = useState(true);
  // Déclaration de l'état pour le bouton cliqué
  const [isclick, setIsclick] = useState('');

  // Fonction pour activer/désactiver le mode sombre
  const darkmode = () => {
    // Inversion de la valeur du mode sombre
    setIsDarkMode(prevMode => !prevMode);
    // Appel de la fonction onChangeMode pour passer la valeur du mode sombre au composant parent
    props.onChangeMode(isDarkMode);
    };
  return (
    <div> 
      {/* Barre de navigation */}
      <nav className="navbar navbar-expand-lg navbar-light bg-transparant">
        <ul className="navbar-nav mr-auto options">
          {/* Bouton "Today" */}
          <li className="nav-item">
            <button className='nav-link hourly' onClick={() => setIsclick('today')}>Today</button>
          </li>
          {/* Bouton "Week" */}
          <li className="nav-item">
            <button className='nav-link week' onClick={() => setIsclick('week')}>Week</button>
          </li>
        </ul>
        {/* Interrupteur pour activer/désactiver le mode sombre */}
        <div className="form-check form-switch swt">
          <input type="checkbox" className="form-check-input" id="switch" checked={isDarkMode} onChange={darkmode} />
        </div>
      </nav>

      {/* Affichage des prévisions météorologiques */}
      <div>
        {isclick === 'week' ? <WeatherOfWeek apiweek={props.weekApi} /> : <WeatherOfToday apitoday={props.todayApi} />}
      </div>

      {/* Affichage des informations météorologiques */}
      <div className="highlights">
        <h2 className="heading">Today's highlights</h2>
        <div className="row cards">
          {/* Carte "Max Temperature" */}
          <div className="col-md-3 under_card">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title card-heading">Max Temperature</h5>
                <div className='content'>
                  {/* Affichage de la température maximale */}
                  <p className="card-text info">{props.api.main && Math.floor(props.api.main.temp_max)} °C</p>
                  {/* Icône */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" className="bi bi-thermometer-sun" viewBox="0 0 16 16">
                    <path d="M5 12.5a1.5 1.5 0 1 1-2-1.415V2.5a.5.5 0 0 1 1 0v8.585A1.5 1.5 0 0 1 5 12.5" />
                    <path d="M1 2.5a2.5 2.5 0 0 1 5 0v7.55a3.5 3.5 0 1 1-5 0zM3.5 1A1.5 1.5 0 0 0 2 2.5v7.987l-.167.15a2.5 2.5 0 1 0 3.333 0L5 10.486V2.5A1.5 1.5 0 0 0 3.5 1m5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-1 0v-1a.5.5 0 0 1 .5-.5m4.243 1.757a.5.5 0 0 1 0 .707l-.707.708a.5.5 0 1 1-.708-.708l.708-.707a.5.5 0 0 1 .707 0M8 5.5a.5.5 0 0 1 .5-.5 3 3 0 1 1 0 6 .5.5 0 0 1 0-1 2 2 0 0 0 0-4 .5.5 0 0 1-.5-.5M12.5 8a.5.5 0 0 1 .5-.5h1a.5.5 0 1 1 0 1h-1a.5.5 0 0 1-.5-.5m-1.172 2.828a.5.5 0 0 1 .708 0l.707.708a.5.5 0 0 1-.707.707l-.708-.707a.5.5 0 0 1 0-.708M8.5 12a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-1 0v-1a.5.5 0 0 1 .5-.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          {/* Carte "Min Temperature" */}
          <div className="col-md-3 under_card">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title card-heading">Min Temperature</h5>
                <div className='content'>
                  {/* Affichage de la température minimale */}
                  <p className="card-text info">{props.api.main && Math.floor(props.api.main.temp_min)} °C</p>
                  {/* Icône */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" className="bi bi-thermometer-snow" viewBox="0 0 16 16">
                    <path d="M5 12.5a1.5 1.5 0 1 1-2-1.415V9.5a.5.5 0 0 1 1 0v1.585A1.5 1.5 0 0 1 5 12.5"/>
                    <path d="M1 2.5a2.5 2.5 0 0 1 5 0v7.55a3.5 3.5 0 1 1-5 0zM3.5 1A1.5 1.5 0 0 0 2 2.5v7.987l-.167.15a2.5 2.5 0 1 0 3.333 0L5 10.486V2.5A1.5 1.5 0 0 0 3.5 1m5 1a.5.5 0 0 1 .5.5v1.293l.646-.647a.5.5 0 0 1 .708.708L9 5.207v1.927l1.669-.963.495-1.85a.5.5 0 1 1 .966.26l-.237.882 1.12-.646a.5.5 0 0 1 .5.866l-1.12.646.884.237a.5.5 0 1 1-.26.966l-1.848-.495L9.5 8l1.669.963 1.849-.495a.5.5 0 1 1 .258.966l-.883.237 1.12.646a.5.5 0 0 1-.5.866l-1.12-.646.237.883a.5.5 0 1 1-.966.258L10.67 9.83 9 8.866v1.927l1.354 1.353a.5.5 0 0 1-.708.708L9 12.207V13.5a.5.5 0 0 1-1 0v-11a.5.5 0 0 1 .5-.5"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          {/* Carte "Humidity" */}
          <div className="col-md-3 under_card">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title card-heading">Humidity</h5>
                <div className='content'>
                  {/* Affichage de l'humidité */}
                  <p className="card-text info">{props.api.main && props.api.main.humidity} %</p>
                  {/* Icône */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="29" height="29" fill="currentColor" className="bi bi-droplet-fill" viewBox="0 0 16 16">
                    <path d="M8 16a6 6 0 0 0 6-6c0-1.655-1.122-2.904-2.432-4.362C10.254 4.176 8.75 2.503 8 0c0 0-6 5.686-6 10a6 6 0 0 0 6 6M6.646 4.646l.708.708c-.29.29-1.128 1.311-1.907 2.87l-.894-.448c.82-1.641 1.717-2.753 2.093-3.13"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          {/* Carte "Sunrise" */}
          <div className="col-md-3 under_card">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title card-heading">Sunrise</h5>
                <div className='content'>
                  {/* Affichage de l'heure du lever de soleil */}
                  <p className="card-text info">{props.api.sys && new Date(props.api.sys.sunrise*1000).toLocaleTimeString()}</p>
                  {/* Icône */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" className="bi bi-sunrise-fill" viewBox="0 0 16 16">
                    <path d="M7.646 1.146a.5.5 0 0 1 .708 0l1.5 1.5a.5.5 0 0 1-.708.708L8.5 2.707V4.5a.5.5 0 0 1-1 0V2.707l-.646.647a.5.5 0 1 1-.708-.708zM2.343 4.343a.5.5 0 0 1 .707 0l1.414 1.414a.5.5 0 0 1-.707.707L2.343 5.05a.5.5 0 0 1 0-.707m11.314 0a.5.5 0 0 1 0 .707l-1.414 1.414a.5.5 0 1 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0M11.709 11.5a4 4 0 1 0-7.418 0H.5a.5.5 0 0 0 0 1h15a.5.5 0 0 0 0-1h-3.79zM0 10a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2A.5.5 0 0 1 0 10m13 0a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          {/* Carte "Sunset" */}
          <div className="col-md-3 under_card">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title card-heading">Sunset</h5>
                <div className='content'>
                  {/* Affichage de l'heure du coucher du soleil */}
                  <p className="card-text info">{props.api.sys && new Date(props.api.sys.sunset*1000).toLocaleTimeString()}</p>
                  {/* Icône */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" className="bi bi-sunset-fill" viewBox="0 0 16 16">
                    <path d="M7.646 4.854a.5.5 0 0 0 .708 0l1.5-1.5a.5.5 0 0 0-.708-.708l-.646.647V1.5a.5.5 0 0 0-1 0v1.793l-.646-.647a.5.5 0 1 0-.708.708zm-5.303-.51a.5.5 0 0 1 .707 0l1.414 1.413a.5.5 0 0 1-.707.707L2.343 5.05a.5.5 0 0 1 0-.707zm11.314 0a.5.5 0 0 1 0 .706l-1.414 1.414a.5.5 0 1 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zM11.709 11.5a4 4 0 1 0-7.418 0H.5a.5.5 0 0 0 0 1h15a.5.5 0 0 0 0-1h-3.79zM0 10a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2A.5.5 0 0 1 0 10m13 0a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          {/* Carte "Wind Status" */}
          <div className="col-md-3 under_card">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title card-heading">Wind Status</h5>
                <div className='content'>
                  {/* Affichage de l'état du vent  */}
                  <p className="card-text info">{props.api.wind && props.api.wind.speed} km/h</p>
                  {/* Icône */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="37" height="37" fill="currentColor" className="bi bi-wind" viewBox="0 0 16 16">
                    <path d="M12.5 2A2.5 2.5 0 0 0 10 4.5a.5.5 0 0 1-1 0A3.5 3.5 0 1 1 12.5 8H.5a.5.5 0 0 1 0-1h12a2.5 2.5 0 0 0 0-5m-7 1a1 1 0 0 0-1 1 .5.5 0 0 1-1 0 2 2 0 1 1 2 2h-5a.5.5 0 0 1 0-1h5a1 1 0 0 0 0-2M0 9.5A.5.5 0 0 1 .5 9h10.042a3 3 0 1 1-3 3 .5.5 0 0 1 1 0 2 2 0 1 0 2-2H.5a.5.5 0 0 1-.5-.5"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}