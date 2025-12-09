import React, { useState } from "react";
import { convertTemp } from "../utils/convert";
import { ICONS_AND_BACKGROUNDS } from "../utils/icons";
import { formatFullDateTime } from "../utils/format";

function Sidebar({ current, today, unit, location, onSearch }) {
  const [city, setCity] = useState("");

  const icon = current?.icon;
  const map = ICONS_AND_BACKGROUNDS[icon] || ICONS_AND_BACKGROUNDS.default;

  const temp = convertTemp(current?.temp, unit);
  const feels = convertTemp(current?.feelslike, unit);

  function submit(e) {
    e.preventDefault();
    if (!city.trim()) return;
    onSearch(city.trim());
  }

  return (
    <aside className="sidebar">
      <form className="search-box" onSubmit={submit}>
        <input
          placeholder="Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="search-btn">Go</button>
      </form>

      <img src={map.icon} className="sidebar-icon" />

      <div className="sidebar-temp-row">
        <span className="sidebar-temp">{temp}</span>
        <span className="sidebar-temp-unit">°{unit}</span>
      </div>

      <div className="sidebar-date">{formatFullDateTime()}</div>

      <div className="sidebar-condition">{current?.conditions}</div>

      <div className="sidebar-extra">
        <div>Feels like: {feels}°{unit}</div>
        <div>Humidity: {current?.humidity}%</div>
        <div>Wind: {current?.windspeed} km/h</div>
      </div>

      <div className="sidebar-location">{location}</div>
    </aside>
  );
}

export default React.memo(Sidebar);
