import { useState } from "react";

export default function CatalogPage({ cars, onAddToCart }) {
  const [sortOrder, setSortOrder] = useState("default");
  const [selectedCar, setSelectedCar] = useState(null);
  const [days, setDays] = useState(1);

  const sortedCars = [...cars].sort((a, b) => {
    if (sortOrder === "asc") return a.price - b.price;
    if (sortOrder === "desc") return b.price - a.price;
    return 0;
  });

  const handleSelectCar = (car) => {
    setSelectedCar(car);
    setDays(1);
  };

  const handleConfirmAdd = () => {
    if (!selectedCar) return;
    onAddToCart(selectedCar, Number(days));
    setSelectedCar(null);
  };

  return (
    <div className="page-container">
      <div className="catalog-header">
        <div>
          <h1>Avtomobillar Katalogi</h1>
          <p>Istalgan mashinani bosing, kunni tanlang va ijara narxini hisoblang</p>
        </div>

        <div className="sort-box">
          <label>Saralash:</label>
          <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="default">Standart tartib</option>
            <option value="asc">Arzon → qimmat</option>
            <option value="desc">Qimmat → arzon</option>
          </select>
        </div>
      </div>

      <div className="cars-grid">
        {sortedCars.map((car) => (
          <div
            key={car.id}
            className="car-card"
            onClick={() => handleSelectCar(car)}
          >
            <div className="car-img-wrap">
              <img src={car.image} alt={car.name} />
              <span className="car-year">{car.year}-yil</span>
            </div>
            <div className="car-body">
              <span className="car-cat">{car.category || "Standart"}</span>
              <h3>{car.name}</h3>
              <p className="car-desc">{car.description || "Qulay va ishonchli avtomobil."}</p>
              <div className="car-footer">
                <div className="car-price">
                  <b>{car.price.toLocaleString()} so'm</b> / kun
                </div>
                <button className="btn-calc">Hisoblash →</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedCar && (
        <div className="modal-backdrop" onClick={() => setSelectedCar(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedCar(null)}>✕</button>
            <img src={selectedCar.image} alt={selectedCar.name} className="modal-img" />
            <h2>{selectedCar.name} ({selectedCar.year})</h2>
            <p>{selectedCar.description}</p>

            <div className="calc-box">
              <div className="calc-row">
                <span>1 kunlik narx:</span>
                <b>{selectedCar.price.toLocaleString()} so'm</b>
              </div>

              <div className="calc-row">
                <label htmlFor="daysInput">Necha kunga ijaraga olasiz?</label>
                <input
                  id="daysInput"
                  type="number"
                  min="1"
                  max="60"
                  value={days}
                  onChange={(e) => setDays(Math.max(1, Number(e.target.value)))}
                />
              </div>

              <div className="calc-total">
                <span>Jami summa:</span>
                <b>{(selectedCar.price * days).toLocaleString()} so'm</b>
              </div>
            </div>

            <button className="btn-primary full-width" onClick={handleConfirmAdd}>
              🛒 Savatga qo'shish
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
