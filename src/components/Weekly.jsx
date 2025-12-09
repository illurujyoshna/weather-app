import React from "react";
import { convertTemp } from "../utils/convert";
import { ICONS_AND_BACKGROUNDS } from "../utils/icons";
import { formatDayLabel } from "../utils/format";

function Weekly({ days, unit, selectedDayIndex, onDayClick }) {
  return (
    <section className="week-strip">
      {days.slice(0, 7).map((d, idx) => {
        const map = ICONS_AND_BACKGROUNDS[d.icon] || ICONS_AND_BACKGROUNDS.default;

        const temp = convertTemp(d.tempmax, unit);

        return (
          <button
            key={idx}
            className={`week-card ${selectedDayIndex === idx ? "active" : ""}`}
            onClick={() => onDayClick(idx)}
          >
            <div className="week-day">{formatDayLabel(d.datetime)}</div>
            <img src={map.icon} className="week-icon" />
            <div className="week-temp">{temp}°{unit}</div>
          </button>
        );
      })}
    </section>
  );
}

export default React.memo(Weekly);
