# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Makan Apa Hari Ini AI

---

## 1. Overview
“Makan Apa Hari Ini AI” adalah aplikasi web berbasis AI yang membantu pengguna (terutama Gen Z & mahasiswa) menentukan pilihan makanan dengan cepat berdasarkan budget, mood, dan preferensi.

Aplikasi ini dirancang untuk mengatasi kebingungan sehari-hari dalam memilih makanan dengan pengalaman yang cepat, simpel, dan menyenangkan.

---

## 2. Objective
- Mengurangi kebingungan memilih makanan  
- Memberikan rekomendasi cepat (<10 detik)  
- Menyediakan pengalaman AI yang fun & relatable  

---

## 3. Target User
- Mahasiswa / anak kos  
- Gen Z (17–25 tahun)  
- Pengguna yang sering bingung memilih makanan  

---

## 4. Core Features

### 4.1 AI Recommendation Engine

**Input:**
- Budget (contoh: 10k – 25k)  
- Mood (pedas, manis, ringan, kenyang)  
- Preferensi (opsional: halal, sehat, junk food)  

**Output:**
- 1–3 rekomendasi makanan  
- Alasan rekomendasi (AI-generated)  
- Alternatif pilihan  

---

### 4.2 Simple Input Interface
- UI minimalis dan cepat  

**Komponen:**
- Budget selector (slider/dropdown)  
- Mood selection (button interaktif)  
- Optional preference toggle  

---

### 4.3 Result Display

**Menampilkan:**
- Nama makanan  
- Deskripsi singkat  
- Alasan kenapa cocok  
- Alternatif makanan  

---

### 4.4 History Feature
- Menyimpan rekomendasi sebelumnya  
- User dapat melihat kembali hasil sebelumnya  

---

### 4.5 Share Feature
- Share hasil ke:
  - WhatsApp  
  - Instagram Story  
- Format menarik (text + emoji)

---

## 5. UI/UX Requirements
- Clean & minimalis  
- Mobile-first design  
- Dark mode + aksen cerah  
- UX cepat (maks 3 step)  
- Animasi ringan (smooth transition)  

---

## 6. AI Behavior
- Gunakan bahasa santai ala Gen Z  
- Tidak terlalu formal  
- Relatable dan fun  

**Contoh:**
“Budget segini cocoknya nasi goreng abang-abang, murah tapi kenyang banget 😭”

---

## 7. Technical Requirements

**Frontend:**
- React / Next.js  

**Backend:**
- API untuk AI processing  

**AI:**
- LLM (Gemini / GPT)  

**Data:**
- Static list makanan:
  - nasi goreng  
  - mie ayam  
  - ayam geprek  
  - bakso  
- Estimasi harga sederhana  

---

## 8. User Flow
1. User membuka web  
2. Input budget dan mood  
3. Klik “Cari Makan”  
4. AI memberikan rekomendasi  
5. User melihat hasil  
6. User dapat share atau melihat history  

---

## 9. MVP Scope

**Include:**
- Input form  
- AI recommendation  
- Result display  
- History  
- Share  

**Exclude:**
- Login system  
- Integrasi GoFood/Grab  
- Database kompleks  

---

## 10. Business Model
- Gratis (MVP)  

**Future:**
- Iklan  
- Affiliate makanan  

---

## 11. Constraints
- Harus simple dan cepat  
- Tidak over-engineering  
- Fokus ke experience user  

---

## 12. Success Metrics
- Rekomendasi muncul <10 detik  
- User kembali menggunakan aplikasi  
- Tingkat share tinggi  