# 📖 Dokumentasi Lengkap - Interactive Quiz Kelas 3 SD

## 📁 Struktur File Project

```
New folder/
├── index.html          # Landing page utama
├── quiz.html           # Page quiz terpisah (alternatif)
├── script.js           # JavaScript logic modular
├── questions.js        # Database soal
├── README.md           # Dokumentasi ringkas
└── DOKUMENTASI.md      # File ini
```

---

## 🎯 Cara Menggunakan Project

### **Opsi 1: Single Page Application (SPA) - RECOMMENDED**
**File yang digunakan:** `index.html` + `script.js` + `questions.js`

1. Buka `index.html` di browser
2. Semua halaman ada dalam satu file (landing, quiz, scoreboard)
3. Navigasi menggunakan JavaScript internal (tidak refresh page)

**Kelebihan:**
- ✓ Single file untuk deployment
- ✓ Loading lebih cepat
- ✓ Tidak perlu server
- ✓ Smooth transitions

---

### **Opsi 2: Multi-Page Application (MPA)**
**File yang digunakan:** `index.html` + `quiz.html` + `script.js` + `questions.js`

1. Buka `index.html` di browser (landing page)
2. Klik subject → redirect ke `quiz.html?subject=matematika`
3. Setelah selesai quiz → kembali ke `index.html`

**Kelebihan:**
- ✓ Modular dan terstruktur
- ✓ Mudah di-maintain
- ✓ Setiap page terpisah

**Setup untuk Opsi 2:**
Ubah di `index.html` baris dalam fungsi `startQuiz()`:
```javascript
// Dari:
showPage('quizPage');

// Menjadi:
window.location.href = `quiz.html?subject=${subject}`;
```

---

## 📝 Daftar File dan Fungsinya

### **1. index.html**
- **Konten:** Landing page dengan 4 tombol subject
- **Fungsi:** 
  - Menampilkan halaman depan yang attractive
  - Pilihan mata pelajaran
  - Dashboard quiz (jika SPA mode)
  - Scoreboard (jika SPA mode)
- **Dependencies:** 
  - `questions.js`
  - `script.js` (untuk SPA mode)

### **2. quiz.html**
- **Konten:** Quiz interface terpisah
- **Fungsi:**
  - Menampilkan soal kuis
  - Progress tracking
  - Scoring system
  - Hasil akhir dengan confetti
- **Dependencies:**
  - `questions.js`
- **Akses:** `quiz.html?subject=matematika`

### **3. script.js**
- **Fungsi:** Logic aplikasi yang modular
- **Fitur Utama:**
  - `startQuiz(subject)` - Mulai kuis
  - `loadQuestion()` - Load soal berikutnya
  - `selectOption(index)` - Pilih jawaban
  - `submitAnswer()` - Submit jawaban
  - `showScoreboard()` - Tampilkan hasil
  - `createConfetti()` - Animasi confetti
- **Manfaat:** Reusable code untuk `index.html` dan `quiz.html`

### **4. questions.js**
- **Konten:** Database soal JSON
- **Struktur:**
```javascript
questionsData = {
  matematika: {
    name: "Matematika",
    icon: "🔢",
    questions: [...]
  },
  // ... subject lainnya
}
```
- **Setiap Soal Memiliki:**
  - `id` - Unique identifier
  - `level` - LOTS/MOTS/HOTS
  - `category` - Kategori soal
  - `stimulus` - Bacaan/informasi
  - `question` - Pertanyaan
  - `options` - Array jawaban
  - `correct` - Index jawaban benar
  - `explanation` - Penjelasan jawaban

---

## 🎨 Fitur & Fungsionalitas

### **Landing Page Features:**
- ✓ Hero title dengan animasi bounce
- ✓ 4 subject cards dengan gradient colors
- ✓ Emoji characters untuk visual appeal
- ✓ Responsive design (mobile-friendly)

### **Quiz Dashboard Features:**
- ✓ Progress bar untuk tracking
- ✓ Level badge (LOTS/MOTS/HOTS)
- ✓ Stimulus reader untuk literasi
- ✓ Interactive option selection
- ✓ Real-time score display
- ✓ Answer explanation setelah submit
- ✓ Smooth transitions antar soal

### **Scoreboard Features:**
- ✓ Confetti celebration animation
- ✓ Final score display
- ✓ Performance message dinamis
- ✓ Star rating system (1-5 stars)
- ✓ Tombol try again & back to home
- ✓ Motivational messages

---

## 🎨 Customization Guide

### **Mengubah Warna Theme:**
Edit di `index.html` atau `quiz.html` dalam `<style>`:
```css
:root {
  --primary-color: #0ea5e9;      /* Sky Blue */
  --accent-color: #fbbf24;        /* Sunshine Yellow */
  --success-color: #10b981;       /* Mint Green */
}
```

### **Menambah Soal Baru:**
Edit `questions.js`:
```javascript
{
  id: 13,
  level: "LOTS",
  category: "Penjumlahan",
  stimulus: "Situasi yang menggambarkan soal...",
  question: "Pertanyaan yang jelas?",
  options: ["Opsi A", "Opsi B", "Opsi C", "Opsi D"],
  correct: 2,  // Index jawaban benar (0-3)
  explanation: "Penjelasan jawaban..."
}
```

### **Mengubah Level Difficulty Warna:**
Edit di `script.js`:
```javascript
const levelColors = {
  'LOTS': 'bg-green-500',    // Hijau
  'MOTS': 'bg-yellow-500',   // Kuning
  'HOTS': 'bg-red-500'       // Merah
};
```

### **Customizing Performance Messages:**
Edit fungsi `getPerformanceFeedback()` di `script.js`:
```javascript
if (percentage === 100) {
    message = '🏆 Custom message here! 🏆';
    stars = '⭐⭐⭐⭐⭐';
}
```

---

## 🚀 Deployment Options

### **Option 1: Local File Opening**
- Buka `index.html` langsung di browser
- Tidak perlu server
- Berfungsi offline

### **Option 2: Simple HTTP Server**
```bash
# Python 3
python -m http.server 8000

# Node.js (dengan http-server)
npx http-server

# PHP
php -S localhost:8000
```
Kemudian buka `http://localhost:8000`

### **Option 3: GitHub Pages**
1. Upload file ke GitHub repo
2. Aktifkan GitHub Pages di settings
3. Akses via `https://username.github.io/repo-name`

### **Option 4: Hosting Services**
- Netlify (drag & drop)
- Vercel
- Firebase Hosting
- AWS S3

---

## 📱 Responsive Breakpoints

- **Mobile:** 0px - 640px
- **Tablet:** 641px - 1024px
- **Desktop:** 1025px+

Semua menggunakan Tailwind CSS responsive classes.

---

## 🔧 Troubleshooting

### **Masalah: Quiz tidak muncul**
- Pastikan `questions.js` sudah di-load sebelum `script.js`
- Check console untuk error messages

### **Masalah: Confetti tidak tampil**
- Pastikan browser support Canvas
- Check JavaScript console untuk error

### **Masalah: Style berantakan**
- Pastikan CDN Tailwind terhubung
- Check internet connection

### **Masalah: Data tidak tersimpan**
- Project ini tidak menyimpan data (stateless)
- Untuk persistence, tambahkan localStorage/database

---

## 💾 Menambah Persistence (LocalStorage)

Tambahkan di `script.js`:
```javascript
function saveProgress() {
    const data = {
        subject: currentSubject,
        score: currentScore,
        timestamp: Date.now()
    };
    localStorage.setItem('quizProgress', JSON.stringify(data));
}

function loadProgress() {
    const data = localStorage.getItem('quizProgress');
    return data ? JSON.parse(data) : null;
}
```

---

## 📊 Struktur Database Soal

```javascript
questionsData = {
  [subjectKey]: {
    name: "Display Name",
    icon: "🎓",
    color: "gradient-class",
    bgColor: "bg-color-class",
    questions: [
      {
        id: number,
        level: "LOTS|MOTS|HOTS",
        category: "string",
        stimulus: "background information",
        question: "actual question",
        options: ["A", "B", "C", "D"],
        correct: 0-3,
        explanation: "detailed reasoning"
      }
    ]
  }
}
```

---

## 📈 Statistics & Analytics (Optional)

Untuk menambah analytics, integrasikan:
```javascript
// Google Analytics
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>

// Tracking soal
function trackQuestion(subject, level, correct) {
    gtag('event', 'question_answered', {
        subject: subject,
        level: level,
        correct: correct
    });
}
```

---

## 🎓 Pedagogical Information

### **LOTS (Lower Order Thinking Skills)**
- Recall/memory-based
- Direct application
- ~8-10 soal per subject
- Waktu: 30-45 detik per soal

### **MOTS (Middle Order Thinking Skills)**
- Application & analysis
- Understanding relationships
- ~5 soal per subject
- Waktu: 60-90 detik per soal

### **HOTS (Higher Order Thinking Skills)**
- Synthesis & evaluation
- Problem-solving
- ~3-5 soal per subject
- Waktu: 2-3 menit per soal

---

## 📞 Support & Contribution

Untuk pertanyaan atau improvement:
1. Check dokumentasi
2. Review code comments
3. Test di browser console
4. Clear cache/cookies

---

## ✅ Checklist Sebelum Deployment

- [ ] Semua file ada di satu folder
- [ ] `questions.js` di-load sebelum `script.js`
- [ ] Tailwind CDN berfungsi
- [ ] Tested di Chrome, Firefox, Safari
- [ ] Responsive checked di mobile
- [ ] Semua links working
- [ ] Audio/video (jika ada) responsive
- [ ] Accessibility standards met

---

**Last Updated:** April 2026
**Version:** 1.0
**Status:** Production Ready ✅
