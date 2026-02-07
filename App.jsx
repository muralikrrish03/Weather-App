import { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [temp, setTemp] = useState("");
  const [error, setError] = useState("");

  const handleClick = async () => {
    try {
      setError("");
      setTemp("");

      const response = await fetch(
        `https://goweather.herokuapp.com/weather/${city}
`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();

      if (!data.temperature) {
        throw new Error("Invalid city name");
      }

      setTemp(data.temperature);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={handleClick}>Get Weather</button>

      {temp && <h3>Current Temperature: {temp}</h3>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default Weather;
