import React from "react";
import "../car.scss";

const Car = ({ car, isSelected }) => {
  return (
    <div className={`car-card ${isSelected ? "car-card--selected" : ""}`}>
      <img src={car.image} alt={car.model.name} className="car-card__image" />

      <p className="car-card__price">
        Već od <br />
        {car.price.fromEUR}€
      </p>
    </div>
  );
};

export default Car;