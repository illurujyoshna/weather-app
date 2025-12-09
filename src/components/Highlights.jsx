import React from "react";
import { formatTimeLabel } from "../utils/format";

function Highlights({ today, current }) {
  return (
    <div className="highlights-grid">

      <div className="highlight-card">
        <div className="highlight-title">UV Index</div>
        <div className="highlight-value">{today?.uvindex ?? "-"}</div>
      </div>

      <div className="highlight-card">
        <div className="highlight-title">Wind Status</div>
        <div className="highlight-value">{current?.windspeed} km/h</div>
      </div>

      <div className="highlight-card">
        <div className="highlight-title">Sunrise & Sunset</div>
        <div className="highlight-value">{formatTimeLabel(today?.sunrise)}</div>
        <div className="highlight-sub">{formatTimeLabel(today?.sunset)}</div>
      </div>

      <div className="highlight-card">
        <div className="highlight-title">Humidity</div>
        <div className="highlight-value">{current?.humidity}%</div>
      </div>

      <div className="highlight-card">
        <div className="highlight-title">Visibility</div>
        <div className="highlight-value">{today?.visibility} km</div>
      </div>

      <div className="highlight-card">
        <div className="highlight-title">Air Quality</div>
        <div className="highlight-value">
          {Math.round((current?.humidity ?? 40) / 2)}
        </div>
      </div>

    </div>
  );
}

export default React.memo(Highlights);
