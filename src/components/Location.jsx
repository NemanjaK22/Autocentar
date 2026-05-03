import React from "react";
import "../location.scss";

const Location = ({ location }) => {
  return (
    <div className="location-card">
      <h3 className="location-card__title">{location.name}</h3>
      <p className="location-card__address">
        <span>Adresa: </span>
        {location.address}, {location.city}
      </p>
    </div>
  );
};

export default Location;