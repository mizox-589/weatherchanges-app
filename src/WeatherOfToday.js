// Définition du composant WeatherOfToday
export default function WeatherOfToday(props){
    return(
        // Conteneur pour les cartes météo d'aujourd'hui
        <div className="cardsOfToday">
            {/* Mapping des données météo d'aujourd'hui pour chaque intervalle de temps */}
            {props.apitoday && props.apitoday.map((elm, index) => (
                // Carte pour chaque intervalle de temps
                <div className="card mb-3 cardoftoday" key={index}>
                    <div className="card-body cardbody">
                        {/* Affichage de l'heure de l'intervalle de temps */}
                        <p className="card-title hour">{elm.dt_txt.split(' ')[1]}</p>
                        {/* Affichage de l'icône météo correspondante */}
                        {elm.weather && elm.weather[0] && elm.weather[0].icon && (
                            <img src={`http://openweathermap.org/img/wn/${elm.weather[0].icon}.png`} alt="weathericon" className="card-img-top icons" />
                        )}
                        {/* Affichage de la température de l'intervalle de temps */}
                        <p className="card-text tempoftoday">{elm.main && Math.floor(elm.main.temp)} °C</p>
                        {/* Affichage de la description météo de l'intervalle de temps */}
                        <p className="card-text descoftoday">{elm.weather && elm.weather[0] && elm.weather[0].description}</p>
                    </div>
                </div>
            ))}
        </div>
    )
  }