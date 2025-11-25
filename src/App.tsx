import { useEffect, useState } from "react";
import "./App.css";
import Input from "./Components/Input";
import Navbar from "./Components/Navbar";
import WeatherCard from "./Components/WeatherCard";
import { initialWeater, type CurrentWeather } from "./CurrentWeather.type";
import { getDate } from "./Helpers/getDate";
initialWeater;
function App() {
  type coordinatesType = {
    latitude: number;
    longitude: number;
    name: string;
  };

  const [data, setData] = useState<CurrentWeather>(initialWeater);

  const [coordinates, setCoordinates] = useState<coordinatesType>({
    latitude: 36.7323,
    longitude: 3.0875,
    name: "Algiers",
  });

  const [city, setCity] = useState<string>("Algiers");

  const fetchCoordinates = async () => {
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );
      const coor = await res.json();
      const result: coordinatesType = coor.results[0];
      setCoordinates({
        latitude: result.latitude,
        longitude: result.longitude,
        name: result.name,
      });
      setCity(result.name);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchUrl = async () => {
    try {
      const res = await fetch(getDate(coordinates.latitude,coordinates.longitude));
      if (!res.ok) return;

      const weather = await res.json();

      setData({ ...weather.current, name: city });
      console.log(weather);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    fetchCoordinates();
  }, [city]);

  useEffect(() => {
    fetchUrl();
  }, [coordinates]);

  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <Input setCity={setCity} setCoordinates={setCoordinates} />
        <WeatherCard data={data} />
      </main>
    </>
  );
}

export default App;
