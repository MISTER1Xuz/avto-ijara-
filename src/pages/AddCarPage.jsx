import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddCarPage({ cars, setCars, user, onSubmitRequest }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [year, setYear] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !price.toString().trim() || !year.toString().trim()) {
      setError("Iltimos, mashina nomi, kunlik narxi va yilini majburiy kiriting!");
      return;
    }

    if (Number(price) <= 0 || Number(year) < 1990) {
      setError("Narx va yilni to'g'ri kiriting!");
      return;
    }

    const yangi = {
      id: Date.now(),
      name: name.trim(),
      price: Number(price),
      year: Number(year),
      category: "Yangi",
      image:
        image.trim() ||
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
      description: description.trim() || "Yangi qo'shilgan avtomobil.",
      submittedBy: user.name,
    };

    if (user.role === "admin") {
      setCars([...cars, yangi]);
      navigate("/");
    } else {
      onSubmitRequest(yangi);
      alert("Arizangiz Adminga yuborildi! Admin tasdiqlagach katalogda ko'rinadi.");
      navigate("/");
    }
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h2>
          {user.role === "admin"
            ? "➕ Yangi mashina qo'shish (Admin)"
            : "📩 Mashina qo'shish uchun Adminga ariza yuborish"}
        </h2>
        <p className="form-sub">
          {user.role === "admin"
            ? "Ma'lumotlarni kiriting, mashina darhol katalogga qo'shiladi."
            : "O'z mashinangizni ijaraga bermoqchi bo'lsangiz, rasm va ma'lumotlarni adminga yuboring."}
        </p>

        {error && <div className="error-box">{error}</div>}

        <form onSubmit={handleSubmit} className="add-form">
          <div className="form-group">
            <label>Mashina nomi *</label>
            <input
              type="text"
              placeholder="Masalan: Chevrolet Onix Premier"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Kunlik narx (so'm) *</label>
              <input
                type="number"
                placeholder="Masalan: 400000"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Ishlab chiqarilgan yili *</label>
              <input
                type="number"
                placeholder="Masalan: 2024"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Mashina rasmi (URL manzil yoki kompyuterdan fayl yuklang)</label>
            <input
              type="text"
              placeholder="Rasm havolasini qo'ying (https://...)"
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />
            <input type="file" accept="image/*" onChange={handleFileChange} className="file-input" />
          </div>

          <div className="form-group">
            <label>Mashina haqida qisqacha ma'lumot</label>
            <textarea
              rows="3"
              placeholder="Dvigatel, qulayliklar, holati haqida yozing..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => navigate("/")}>
              Bekor qilish
            </button>
            <button type="submit" className="btn-primary">
              {user.role === "admin" ? "Katalogga qo'shish" : "Adminga yuborish"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
