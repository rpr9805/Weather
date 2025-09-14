import React, { useEffect, useState } from "react";

import getClima from "./data/clima";
import'./clima.css';

export default function Clima() {
    const [data, setData] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            const clima = await getClima(40.71, -74.01, "2025-08-16", "2025-08-30");
            setData(clima);
        };
        fetchData();
    }, []);

    if (!data) return <p>Cargando clima...</p>;

    const roundedTemps= data.hourly.temperature_2m.map(temp => Math.round(temp));
    const currentTemp = roundedTemps[0];
    const hourlyTemps = roundedTemps.slice(0, 4);
    const hourlyData = data.hourly.time.slice(0, 4); 
    const hourlyTemperatures = roundedTemps.slice(0, 4);


    const handleRecommendationClick = () => {
    alert("En construccion.");
  };

    return (
       <div className="clima-container">
      <div className="clima-display">
        <div className="clima-icon">☀️</div>
        <div className="current-temp">
          {roundedTemps[0]}°C
        </div>
        <div className="hourly-temperatures">
          <ul>
            {hourlyData.map((time, i) => (
              <li key={i}>
                <span>{time.getHours()}:00</span>: {hourlyTemperatures[i]}°C
              </li>
            ))}
          </ul>
        </div>
      </div>
      <button className="recommended-activities-button" onClick={handleRecommendationClick}>
        Ver actividades recomendadas ahora
      </button>
    </div>
    );
}