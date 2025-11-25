import type { CurrentWeather } from "../CurrentWeather.type";
const WeatherCard = ({ data }: { data: CurrentWeather }) => {
  console.log(data);
  return (
    <div>
      <div>
        <h1>ville :{data?.name} </h1>
        <p>Température actuelle :{data?.temperature_2m} °C</p>
        <p>Humidité :{data?.relative_humidity_2m} %</p>
        <p>wind :{data?.wind_speed_10m} %</p>
      </div>
    </div>
  );
};

export default WeatherCard;
