// Définition du composant WeatherOfWeek
export default function WeatherOfWeek(props){
    // Objets pour stocker les données météo par jour et par 4 jours
    const weatherDataByDay = {};
    const weatherDataBy4Day = {};
  
    // Fonction pour obtenir le nom du jour à partir de son numéro
    const getDayName = (dayNumber) => {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        return days[dayNumber];
    };
  
    // Boucle à travers les données météo de la semaine et les regroupe par jour
    props.apiweek.forEach(forecast => {
        const date = new Date(forecast.dt_txt.split(' ')[0]);
        const dayName = getDayName(date.getDay());
        if (!weatherDataByDay[dayName]) {
            weatherDataByDay[dayName] = [];
        }
        weatherDataByDay[dayName].push(forecast); 
    });
  
    // Sélection des prévisions pour les 4 prochains jours complets
    let i=1;
    Object.keys(weatherDataByDay).map(date=>{
        if(weatherDataByDay[date].length==8 && i<5){
            weatherDataBy4Day[date]=weatherDataByDay[date];
            i++;
        }
    })
  
    // Fonction pour trouver la température minimale parmi les prévisions
    const findMinTemperature = (forecasts) => {
        let minTemp = Infinity;
        forecasts.forEach((forecast) => {
            if (forecast.main.temp < minTemp) {
                minTemp = forecast.main.temp;
            }
        });
        return minTemp;
    };
  
    // Fonction pour trouver la température maximale parmi les prévisions
    const findMaxTemperature = (forecasts) => {
        let maxTemp = 0;
        forecasts.forEach((forecast) => {
            if (forecast.main.temp > maxTemp) {
                maxTemp = forecast.main.temp;
            }
        });
        return maxTemp;
    };
  
    // Fonction pour obtenir l'URL de l'icône météo
    const getWeatherIcon = (iconCode) => {
        return `http://openweathermap.org/img/wn/${iconCode}.png`;
    };
  
    return(
        // Conteneur pour les cartes météo de la semaine
        <div className="cardsOfWeek">
            {/* Mapping des données météo pour chaque jour */}
            {Object.keys(weatherDataBy4Day).map((date, index) => (
                // Carte pour chaque jour
                <div className="myCard" key={index}>
                    <div className="card innerCard">
                        {/* Face avant de la carte affichant les informations principales */}
                        <div className="card-body frontSide">
                            {/* Affichage du nom du jour */}
                            <p className="card-title hour">{date}</p>
                            {/* Affichage de l'icône météo pour le moment sélectionné */}
                            <img src={weatherDataBy4Day[date][5] && weatherDataBy4Day[date][5].weather[0] && weatherDataBy4Day[date][5].weather[0].icon &&
                                getWeatherIcon(weatherDataBy4Day[date][5].weather[0].icon)} alt='weatherbyday' className=" icons" />
                            {/* Affichage de la température minimale et maximale */}
                            <p className="card-text tempoftoday">
                                {Math.floor(findMinTemperature(weatherDataBy4Day[date]))} °C - {Math.floor(findMaxTemperature(weatherDataBy4Day[date]))} °C
                            </p>
                            {/* Affichage de la description météo */}
                            <p className="card-text descoftoday">
                                {weatherDataBy4Day[date][5] && weatherDataBy4Day[date][5].weather[0] && weatherDataBy4Day[date][5].weather[0].description}
                            </p>
                        </div>
                        {/* Face arrière de la carte affichant les détails des prévisions */}
                        <div className="card-body backSide">
                            {/* Mapping des prévisions pour chaque intervalle de temps */}
                            {weatherDataBy4Day[date].map((elm, index) => (
                                <div className='details' key={index}>
                                    {/* Affichage de l'heure de l'intervalle de temps */}
                                    <p className='hours'>{elm.dt_txt.split(' ')[1]}</p>
                                    {/* Affichage de l'icône météo pour l'intervalle de temps */}
                                    <img className='img' src={elm.weather && elm.weather[0] && getWeatherIcon(elm.weather[0].icon)} alt='weather' />
                                    {/* Affichage de la température pour l'intervalle de temps */}
                                    <p className='temp'>{elm.main && Math.floor(elm.main.temp)} °C</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
  }