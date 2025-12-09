import React from "react";
import { ICONS_AND_BACKGROUNDS } from "../utils/icons";
import { convertTemp } from "../utils/convert";
import { formatHourLabel } from "../utils/format";

function Hourly({ unit, hours }) {
  return (
    <section className="hour-grid">
      {hours.slice(0, 24).map((h, idx) => {
        const map = ICONS_AND_BACKGROUNDS[h.icon] || ICONS_AND_BACKGROUNDS.default;

        const temp = convertTemp(h.temp, unit);

        return (
          <div className="hour-card" key={idx}>
            <div className="hour-time">{formatHourLabel(h.datetime, idx)}</div>
            <img src={map.icon} className="hour-icon" />
            <div className="hour-temp">{temp}°{unit}</div>
          </div>
        );
      })}
    </section>
  );
}

export default React.memo(Hourly);
