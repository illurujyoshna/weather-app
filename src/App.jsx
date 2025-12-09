import React, { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Tabs from "./components/Tabs";
import Hourly from "./components/Hourly";
import Weekly from "./components/Weekly";
import Highlights from "./components/Highlights";
import { ICONS_AND_BACKGROUNDS } from "./utils/icons";
import "./App.css";

const API_KEY = "EJ6UBL2JEQGYB3AA4ENASN62J";

function App() {
  const [city, setCity] = useState("Bangalore");
  const [data, setData] = useState(null);
  const [unit, setUnit] = useState("C");
  const [tab, setTab] = useState("today");
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  async function fetchWeather(cityName) {
    try {
      const res = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cityName}?unitGroup=metric&key=${API_KEY}&contentType=json`
      );

      const json = await res.json();
      setData(json);
      setCity(cityName);

      // reset selected day
      setSelectedDayIndex(0);
      setTab("today");

      // set background
      const iconKey = json.currentConditions.icon;
      const bg =
        ICONS_AND_BACKGROUNDS[iconKey]?.bg ||
        ICONS_AND_BACKGROUNDS.default.bg;

      document.body.style.backgroundImage = `url(${bg})`;
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
    } catch (error) {
      alert("City not found");
    }
  }

  useEffect(() => {
    fetchWeather(city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!data) return <div className="loading">Loading...</div>;

  const days = data.days;
  const today = days[selectedDayIndex];
  const current = data.currentConditions;

  return (
    <div className="app-container">
      {/* LEFT SIDE — SIDEBAR */}
      <Sidebar
        current={current}
        today={today}
        unit={unit}
        location={data.resolvedAddress}
        onSearch={fetchWeather}
      />

      {/* RIGHT — MAIN PANEL */}
      <main className="main-panel">
        <header className="header">
          <Tabs active={tab} setActive={setTab} />

          {/* BLACK °C °F BUTTONS */}
          <div className="unit-toggle">
            <button
              className={`unit-btn ${unit === "C" ? "active" : ""}`}
              onClick={() => setUnit("C")}
            >
              °C
            </button>
            <button
              className={`unit-btn ${unit === "F" ? "active" : ""}`}
              onClick={() => setUnit("F")}
            >
              °F
            </button>
          </div>
        </header>

        {/* TODAY HOURLY OR WEEK VIEW */}
        {tab === "today" ? (
          <Hourly unit={unit} hours={today.hours} />
        ) : (
          <Weekly
            days={days}
            unit={unit}
            selectedDayIndex={selectedDayIndex}
            onDayClick={(index) => {
              setSelectedDayIndex(index);
              setTab("today");
            }}
          />
        )}

        {/* HIGHLIGHTS */}
        <section className="highlights-section">
          <h2 className="section-title">Today's Highlights</h2>
          <Highlights today={today} current={current} />
        </section>

        {/* FOOTER */}
        <footer className="footer">
          Weather Prediction App by{" "}
          <span className="footer-name">ILLURU JYOSHNA</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
