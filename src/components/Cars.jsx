import React from "react";
import Car from "./Car";
import "../cars.scss";

const Cars = ({ cars, selectedCarId }) => {
  return (
    <div className="cars-list">
      {cars.map((car) => (
        <Car
          key={car.id}
          car={car}
          isSelected={car.id === selectedCarId}
        />
      ))}
    </div>
  );
};

export default Cars;