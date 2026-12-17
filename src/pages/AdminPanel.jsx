import { useState } from "react";
import { Link } from "react-router-dom";

export default function AdminPanel({
  cars,
  setCars,
  requests,
  onApproveRequest,
  onRejectRequest,
}) {
  const [editingCar, setEditingCar] = useState(null);

  const handleDelete = (id) => {
    if (window.confirm("Rostdan ham bu mashinani o'chirmoqchimisiz?")) {
      setCars(cars.filter((car) => car.id !== id));
    }
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingCar.name.trim() || !editingCar.price || !editingCar.year) return;
    setCars(cars.map((c) => (c.id === editingCar.id ? editingCar : c)));
    setEditingCar(null);
  };

  return (
    <div className="page-container">
      <div className="admin-top">
        <h1>👑 Admin Boshqaruv Paneli (CRUD)</h1>
        <Link to="/add" className="btn-primary">+ Yangi mashina (Create)</Link>
      </div>

      <div className="admin-section">
        <h2>📩 Klientlardan kelgan arizalar ({requests.length})</h2>
        {requests.length === 0 ? (
          <p className="empty-text">Hozircha yangi arizalar yo'q.</p>
        ) : (
          <div className="requests-grid">
            {requests.map((req) => (
              <div key={req.id} className="request-card">
                <img src={req.image} alt={req.name} />
                <div className="req-info">
                  <span className="req-user">Klient: <b>{req.submittedBy}</b></span>
                  <h3>{req.name} ({req.year}-yil)</h3>
                  <p className="req-price">{Number(req.price).toLocaleString()} so'm / kun</p>
                  <p className="req-desc">{req.description}</p>
                  <div className="req-btns">
                    <button className="btn-approve" onClick={() => onApproveRequest(req)}>
                      ✅ Tasdiqlash
                    </button>
                    <button className="btn-reject" onClick={() => onRejectRequest(req.id)}>
                      ❌ Rad etish
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="admin-section">
        <h2>🚘 Katalogdagi mashinalar ({cars.length} ta)</h2>
        <div className="table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Rasm</th>
                <th>Nomi</th>
                <th>Yili</th>
                <th>Kunlik narx</th>
                <th>Amallar (Update / Delete)</th>
              </tr>
            </thead>
            <tbody>
              {cars.map((car) => (
                <tr key={car.id}>
                  <td>
                    <img src={car.image} alt={car.name} className="table-img" />
                  </td>
                  <td><b>{car.name}</b></td>
                  <td>{car.year}</td>
                  <td>{car.price.toLocaleString()} so'm</td>
                  <td className="action-cells">
                    <button className="btn-edit" onClick={() => setEditingCar({ ...car })}>
                      ✏️ Tahrirlash
                    </button>
                    <button className="btn-del" onClick={() => handleDelete(car.id)}>
                      🗑️ O'chirish
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editingCar && (
        <div className="modal-backdrop" onClick={() => setEditingCar(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2>✏️ Mashinani tahrirlash</h2>
            <form onSubmit={handleSaveEdit} className="add-form">
              <label>Mashina nomi</label>
              <input
                type="text"
                value={editingCar.name}
                onChange={(e) => setEditingCar({ ...editingCar, name: e.target.value })}
              />
              <label>Kunlik narx (so'm)</label>
              <input
                type="number"
                value={editingCar.price}
                onChange={(e) => setEditingCar({ ...editingCar, price: Number(e.target.value) })}
              />
              <label>Yili</label>
              <input
                type="number"
                value={editingCar.year}
                onChange={(e) => setEditingCar({ ...editingCar, year: Number(e.target.value) })}
              />
              <label>Rasm URL</label>
              <input
                type="text"
                value={editingCar.image}
                onChange={(e) => setEditingCar({ ...editingCar, image: e.target.value })}
              />
              <label>Tavsif</label>
              <textarea
                value={editingCar.description}
                onChange={(e) => setEditingCar({ ...editingCar, description: e.target.value })}
              />
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setEditingCar(null)}>
                  Bekor qilish
                </button>
                <button type="submit" className="btn-primary">Saqlash</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
