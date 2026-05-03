import React from "react";
import Location from "./Location";
import "../locations.scss";
import bg from "../assets/bg.jpg";

const Locations = ({ locations }) => {
  return (
    <section
  className="locations-section"
  style={{ backgroundImage: `url(${bg})` }}
>
      <div className="locations-content">
        <h2 className="locations-title">Prodajne lokacije</h2>

        <div className="locations-list">
          {locations.map((location, index) => (
            <Location key={index} location={location} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Locations;