// Import des styles et des composants
import './App.css';
import Sidebar from './SideBar';
import MainContent from './MainContent';
import { useState, useEffect } from 'react';

function App() {
  // Déclaration des états
  const [isDark, setIsDark] = useState(false); // État pour le mode sombre
  const [currentWeather, setCurrentWeather] = useState(''); // État pour les données météorologiques actuelles
  const [todayForecast, setTodayForecast] = useState(''); // État pour les prévisions météorologiques du jour
  const [weekForecast, setWeekForecast] = useState(''); // État pour les prévisions météorologiques de la semaine
  const [fiveDaysForecast, setFiveDaysForecast] = useState(''); // État pour les prévisions météorologiques sur 5 jours
  
  const API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY; // Clé API pour OpenWeatherMap  


  useEffect(() => {
    // Effet pour obtenir les données météorologiques actuelles et les prévisions
    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords;
      fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`)
        .then(response => response.json())
        .then(data => {
          setCurrentWeather(data);
          fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`)
            .then(response => response.json())
            .then(data => {
              setFiveDaysForecast(data.list);
              const todayDate = new Date().toISOString().split('T')[0];
              const todayForecast = data.list.filter(forecast => forecast.dt_txt.includes(todayDate));
              const weekForecast = data.list.filter(forecast => !forecast.dt_txt.includes(todayDate));
              setTodayForecast(todayForecast);
              setWeekForecast(weekForecast);
            })
            .catch(() => alert('Position not found!!!'));
        })
        .catch(() => alert('Position not found!!!'));
    }, () => {
      alert('Error getting user location');
    });
  }, []);
  // Fonction pour rechercher les données météorologiques par nom de ville
  const searchWeather = (cityname) => {
    if (cityname.trim() !== '') {
      fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${API_KEY}&units=metric`)
        .then(response => response.json())
        .then(data => {
          setCurrentWeather(data);
          fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${cityname}&appid=${API_KEY}&units=metric`)
            .then(response => response.json())
            .then(data => {
              setFiveDaysForecast(data.list);
              const today = new Date().toISOString().split('T')[0];
              const todayForecast = data.list.filter(forecast => forecast.dt_txt.includes(today));
              const weekForecast = data.list.filter(forecast => !forecast.dt_txt.includes(today));
              setTodayForecast(todayForecast);
              setWeekForecast(weekForecast);
            })
            .catch(() => alert('City not found!!'));
        })
        .catch(() => alert('City not found!!'));
    }
  }; 
  // Fonction pour gérer la recherche de ville
  const SearshCity = (value) => {
    if (value.trim() !== '') {
      searchWeather(value);

  } else {
      alert('Please enter the name of the city');
  }
  };
  // Fonction pour changer le mode (clair/sombre)
  const ChangeMode =(value) =>{
    setIsDark(value);
  }
  // Rendu de l'application
  return (
    <div className={isDark?'darkmode':'lightmode'}>
      <div className='container'>
        <div className="row">
          <div className="col-md-12 wrapper">
            <div className="row">
              {/* Sidebar */}
              <div className="col-md-3 sidebar" >
                <Sidebar api={currentWeather} onSearshCity={SearshCity}/>
              </div>
              {/* Contenu principal */}
              <div className="col-md-9 main">
                <MainContent api={currentWeather} onChangeMode={ChangeMode} todayApi={todayForecast} weekApi={weekForecast}/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default App;