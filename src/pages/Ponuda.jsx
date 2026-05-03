import React from "react";
import { useState } from "react";
import "../ponuda.scss";

const Ponuda = ({ cars }) => {
  const [selectedCar, setSelectedCar] = useState(cars[0]);

  return (
    <section className="ponuda">
      <div className="ponuda-car">
        <img src={selectedCar.image} alt={selectedCar.model.name} />
      </div>

      <div className="ponuda-info">
        <div className="ponuda-header">
          <h2>Izračunaj cenu svog auta iz snova</h2>
          <p>Počevši od {selectedCar.price.fromEUR}€</p>
        </div>

        <div className="info-grid">
          <p>
            Model automobila:
            <br />
            <strong>{selectedCar.model.name}</strong>
          </p>

          <p>
            Tip motora:
            <br />
            <strong>{selectedCar.defaultEngine}</strong>
          </p>

          <p>
            Boja automobila:
            <br />
            <span
              className="color-box"
              style={{ backgroundColor: selectedCar.colorHex }}
            ></span>
            <strong>{selectedCar.colorHex}</strong>
          </p>

          <p>
            Tip boje automobila:
            <br />
            <strong>{selectedCar.finish}</strong>
          </p>

          <p>
            Opseg cene:
            <br />
            <strong>
              {selectedCar.price.fromEUR}€ - {selectedCar.price.toEUR}€
            </strong>
          </p>

          <p>
            Kontakt mejl:
            <br />
            <strong>primer@email.com</strong>
          </p>
        </div>
      </div>

      <div className="ponuda-cards">
        {cars.map((car) => (
          <button
            key={car.id}
            className={`ponuda-card ${
              selectedCar.id === car.id ? "active" : ""
            }`}
            onClick={() => setSelectedCar(car)}
          >
            <img src={car.image} alt={car.model.name} />
            <span>Već od</span>
            <strong>{car.price.fromEUR}€</strong>
          </button>
        ))}
      </div>
    </section>
  );
};

export default Ponuda;