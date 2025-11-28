import WeatherCard from "../components/WeatherCard";

export default async function Home() {
  const API_KEY = process.env.NEXT_PUBLIC_WEATHER_KEY;
  const CITY = process.env.NEXT_PUBLIC_CITY;

  const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${CITY}&days=7&aqi=no&alerts=no`;

  let data = null;

  try {
    const res = await fetch(url, { cache: "no-store" });
    data = await res.json();
  } catch (e) {
    console.error("Алдаа:", e);
  }

  return (
    <div className="container">
      <h1 className="title">{CITY} — 7 хоногийн цаг агаар</h1>

      {!data ? (
        <p>Мэдээлэл ачаалж байна...</p>
      ) : (
        <div className="grid">
          {data.forecast.forecastday.map((day, idx) => (
            <WeatherCard key={idx} day={day} />
          ))}
        </div>
      )}
    </div>
  );
}