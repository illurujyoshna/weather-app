import React from "react";

function Tabs({ active, setActive }) {
  return (
    <div className="tabs">
      <button
        className={`tab-btn ${active === "today" ? "active" : ""}`}
        onClick={() => setActive("today")}
      >
        Today
      </button>

      <button
        className={`tab-btn ${active === "week" ? "active" : ""}`}
        onClick={() => setActive("week")}
      >
        Week
      </button>
    </div>
  );
}

export default React.memo(Tabs);
