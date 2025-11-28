export default function WeatherCard({ day }) {
  return (
    <div className="card">
      <h3>{day.date}</h3>
      <img src={`https:${day.day.condition.icon}`} alt="" />
      <p>{day.day.condition.text}</p>

      <p className="temp">
        Өдөр: {day.day.maxtemp_c}°C
        <br />
        Шөнө: {day.day.mintemp_c}°C
      </p>
    </div>
  );
}
