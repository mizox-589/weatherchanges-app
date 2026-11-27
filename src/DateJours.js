import React, { useState, useEffect } from 'react';

// Composant fonctionnel DateTimeComponent
const DateTimeComponent = () => {
  // Utilisation du hook useState pour gérer l'état dateTime
  const [dateTime, setDateTime] = useState(getDateTime());

   // Utilisation du hook useEffect pour mettre à jour l'heure chaque seconde
  useEffect(() => {
    // Création d'un intervalle qui met à jour dateTime chaque seconde
    const intervalId = setInterval(() => {
      setDateTime(getDateTime());
    }, 1000);

     // Nettoyage de l'intervalle lors du démontage du composant
    return () => clearInterval(intervalId);
  }, []); // [] pour s'assurer que useEffect ne se déclenche qu'une seule fois lors du montage du composant

   // Fonction pour obtenir la date et l'heure actuelles
  function getDateTime() {
    const now = new Date();
    let hour = now.getHours();
    let minute = now.getMinutes();

    // Tableau des jours de la semaine
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ];

    // Conversion de l'heure et des minutes en format hh:mm
    hour = hour % 24;
    hour = hour < 10 ? "0" + hour : hour;
    minute = minute < 10 ? "0" + minute : minute;

    // Obtention du nom du jour de la semaine
    const dayString = days[now.getDay()];

     // Retourne la date et l'heure formatées
    return `${dayString}, ${hour}:${minute}`;
  }

  // Rendu du composant
  return (
    <div className="mt-3">
      {/* Affichage de la date et de l'heure */}
      <p className="h5 font-weight-bold" id='datetime'>{dateTime}</p>
    </div>
  );
};

export default DateTimeComponent;