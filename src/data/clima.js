import { fetchWeatherApi } from "openmeteo";

const getClima = async (latitude = 52.52, longitude = 13.41, start_date =
"2025-08-16", end_date = "2025-08-30") => {
    const params = {
        latitude,
        longitude,
        start_date,
        end_date,
        hourly: "temperature_2m",
    };
    const url = "https://archive-api.open-meteo.com/v1/archive";
    const responses = await fetchWeatherApi(url, params);

    const response = responses[0];

    const utcOffsetSeconds = response.utcOffsetSeconds();
    const hourly = response.hourly();
        
    const weatherData = {
        coordinates: {
        latitude: response.latitude(),
        longitude: response.longitude(),
        elevation: response.elevation(),
        },
        hourly: {
            time: [...Array((Number(hourly.timeEnd()) - Number(hourly.time())) /
hourly.interval())].map(
                (_, i) => new Date((Number(hourly.time()) + i * hourly.interval() +
utcOffsetSeconds) * 1000)
            ),
            temperature_2m: hourly.variables(0).valuesArray(),
        },
    };

    return weatherData;
};
export default getClima;