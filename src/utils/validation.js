export function validateEmail(email) {
  if (!email || !email.trim()) return "Email manzilini kiriting.";
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(email.trim())) return "To'g'ri email manzilini kiriting.";
  return '';
}

export function validatePhone(phone) {
  if (!phone || !phone.trim()) return "Telefon raqamini kiriting.";
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 9) return "Telefon raqami kamida 9 ta raqamdan iborat bo'lishi kerak.";
  return '';
}

export function validateRequired(value, label) {
  if (value === null || value === undefined || String(value).trim() === '') {
    return `${label} maydonini to'ldiring.`;
  }
  return '';
}

export function validateRegisterForm({ name, email, phone, password }) {
  const errors = {};
  if (!name || name.trim().length < 2) {
    errors.name = "Ism kamida 2 ta belgidan iborat bo'lishi kerak.";
  }
  const emailErr = validateEmail(email);
  if (emailErr) errors.email = emailErr;

  const phoneErr = validatePhone(phone);
  if (phoneErr) errors.phone = phoneErr;

  if (!password || password.length < 6) {
    errors.password = "Parol kamida 6 ta belgidan iborat bo'lishi kerak.";
  }
  return errors;
}

export function validateLoginForm({ email, password }) {
  const errors = {};
  const emailErr = validateEmail(email);
  if (emailErr) errors.email = emailErr;
  if (!password || !password.trim()) {
    errors.password = "Parolni kiriting.";
  }
  return errors;
}

export function validateCarForm(form, requireOwner = false) {
  const errors = {};
  if (!form.image || !String(form.image).trim()) {
    errors.image = "Avtomobil rasmini kiriting yoki yuklang.";
  }
  if (!form.name || String(form.name).trim().length < 2) {
    errors.name = "Avtomobil nomini kiriting.";
  }
  const yearNum = Number(form.year);
  if (!form.year || Number.isNaN(yearNum) || yearNum < 1995 || yearNum > 2027) {
    errors.year = "Ishlab chiqarilgan yil 1995–2027 oralig'ida bo'lishi kerak.";
  }
  const priceNum = Number(form.dailyPrice);
  if (!form.dailyPrice || Number.isNaN(priceNum) || priceNum <= 0) {
    errors.dailyPrice = "Kunlik narx 0 dan katta bo'lishi kerak.";
  }
  if (!form.category || !String(form.category).trim()) {
    errors.category = "Kategoriyani tanlang.";
  }
  if (!form.description || String(form.description).trim().length < 10) {
    errors.description = "Batafsil ma'lumot kamida 10 ta belgidan iborat bo'lishi kerak.";
  }
  if (requireOwner) {
    if (!form.ownerName || String(form.ownerName).trim().length < 2) {
      errors.ownerName = "Egasi ismini kiriting.";
    }
    const phoneErr = validatePhone(form.phone);
    if (phoneErr) errors.phone = phoneErr;
  }
  return errors;
}
