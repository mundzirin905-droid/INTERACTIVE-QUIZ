# 🎨 Referensi Ornamen & Background - Interactive Quiz

## 📊 Daftar Ornamen yang Digunakan

### 👨‍🚀 Astronot & Space (Tema Luar Angkasa)
- `👨‍🚀` - Astronot pria
- `👩‍🚀` - Astronot wanita
- `🪐` - Planet
- `🌍` - Bumi
- `⭐` - Bintang (dengan efek twinkle)
- `✨` - Kilatan cahaya
- `🌟` - Bintang bersinar

### 🔬 Sains & Penelitian (Tema Lab)
- `🔬` - Mikroskop (untuk ilmu sains)
- `🔭` - Teleskop (untuk astronomi)
- `⚗️` - Labu Erlenmeyer (untuk kimia)
- `🧬` - DNA (untuk biologi)
- `⚛️` - Atom (untuk fisika)
- `🧪` - Tabung reaksi (untuk eksperimen)

### 📚 Sekolah & Pembelajaran (Tema Pendidikan)
- `📚` - Buku (simbol belajar)
- `✏️` - Pensil (alat tulis)
- `🖊️` - Pulpen (alat tulis)
- `📖` - Buku terbuka (membaca)
- `🎓` - Topi akademik (lulus)
- `📐` - Penggaris segitiga (matematika)
- `💡` - Bola lampu (ide/kreativitas)

### 🌿 Alam & Lingkungan (Tema Kehidupan)
- `🌿` - Ranting daunGeometri
- `🍃` - Daun hijau
- `🌱` - Tunas/Tanaman kecil
- `🌾` - Gandum/Padi (pertanian)

### 🎉 Perayaan & Motivasi (Tema Kemenangan)
- `🎉` - Pesta/Perayaan
- `🎊` - Bola pesta
- `🏆` - Trofi/Penghargaan
- `👏` - Tepuk tangan

---

## 🎨 Background Gradients

### 1. Landing Page (Utama)
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%);
```
**Warna:** Purple → Violet → Pink → Blue → Cyan
**Efek:** Animasi shifting gradient yang smooth

### 2. Quiz Page
```css
background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
```
**Warna:** Light Gray → Blue Gray
**Kesan:** Tenang dan fokus untuk mengerjakan soal

### 3. Scoreboard Page
```css
background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
```
**Warna:** Peach → Salmon Orange
**Kesan:** Hangat dan celebratory untuk perayaan

---

## 🎬 Animasi Ornamen

### Floating Animations
1. **float-slow** (6 detik)
   - Bergerak naik-turun dan kiri-kanan secara lambat
   - Cocok untuk elemen utama

2. **float-slow-reverse** (8 detik)
   - Gerak floating terbalik dari float-slow
   - Menciptakan kesan dinamis

### Rotasi
1. **rotate-slow** (20 detik)
   - Rotasi searah jarum jam
   - Cocok untuk planet (🪐)

2. **rotate-reverse** (15 detik)
   - Rotasi berlawanan jarum jam

### Efek Lainnya
1. **twinkle** (3 detik)
   - Opacity berubah dari 0.15 ke 0.5
   - Cocok untuk bintang dan lampu
   - Menciptakan efek berkelip

---

## 📍 Penempatan Ornamen di Landing Page

```
TOP ROW (Atas)
┌─────────────────────────────────────────────┐
│ 👨‍🚀        🪐        ⭐        🔬        👩‍🚀  │
│ (kiri)   (kiri)   (kanan)   (kanan)  (kanan)│
├─────────────────────────────────────────────┤
│                                             │
│        [MAIN CONTENT AREA]                  │
│        🎓 Quiz Seru! 🎓                    │
│        Belajar Sambil Bermain              │
│                                             │
├─────────────────────────────────────────────┤
│ 🔬        🌍        💡        🌟        🎓  │
│ (kiri)   (kanan)  (kanan)  (kanan)  (kanan)│
└─────────────────────────────────────────────┘
BOTTOM ROW (Bawah)
```

---

## 🔧 Cara Menambah/Mengubah Ornamen

### Di Landing Page (index.html):
```html
<!-- Tambah ornamen baru -->
<div class="ornament ornament-large float-slow" style="top: 5%; left: 8%;">
    👨‍🚀
</div>
```

**Parameter:**
- `ornament` - Class dasar
- `ornament-large` atau `ornament-small` - Ukuran (bisa custom)
- `float-slow` atau `float-slow-reverse` - Animasi gerakan
- `twinkle` - Efek berkelip (opsional)
- `style="top: X%; left/right: Y%;"` - Posisi

### Contoh Kombinasi:
```html
<!-- Bintang yang berkelip di atas kanan -->
<div class="ornament ornament-small float-slow twinkle" style="top: 20%; right: 20%;">
    ⭐
</div>

<!-- Planet yang berputar di atas kiri -->
<div class="ornament ornament-large float-slow rotate-slow" style="top: 10%; left: 15%;">
    🪐
</div>

<!-- Tabung reaksi yang bergerak di bawah -->
<div class="ornament ornament-large float-slow-reverse" style="bottom: 15%; left: 8%;">
    🧪
</div>
```

---

## 🎨 Customization: Mengubah Warna Ornamen

### Opsi 1: Mengubah Opacity Semua Ornamen
Edit di style tag:
```css
.ornament {
    opacity: 0.2;  /* Ganti dari 0.15 menjadi lebih terlihat */
}
```

### Opsi 2: Warna Spesifik untuk Ornamen Tertentu
```html
<div class="ornament ornament-large float-slow" style="top: 5%; left: 8%; color: #FFD700;">
    👨‍🚀
</div>
```

### Opsi 3: Tambah CSS Class Khusus
```css
.ornament-highlight {
    opacity: 0.4 !important;
    filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.5));
}
```

```html
<div class="ornament ornament-large float-slow ornament-highlight">
    🏆
</div>
```

---

## 📱 Responsive Ornamen

Semua ornamen sudah fully responsive berkat:
- Positioning menggunakan persentase (`top: 5%`, `left: 8%`)
- Ukuran font yang fleksibel
- Mobile-friendly z-index management

### Untuk Mobile:
Ornamen akan tetap terlihat di semua ukuran screen karena:
- Menggunakan `position: absolute`
- Persentase positioning
- Font-size mengikuti viewport

---

## ✨ Efek Tambahan yang Bisa Ditambahkan

### 1. Glow Effect
```css
.ornament-glow {
    filter: drop-shadow(0 0 8px rgba(100, 200, 255, 0.6));
}
```

### 2. Scale on Hover (untuk interaktif)
```css
.ornament:hover {
    transform: scale(1.2);
    opacity: 0.5;
}
```

### 3. Multiple Shadows
```css
.ornament-shadow {
    filter: drop-shadow(0 4px 8px rgba(0,0,0,0.2))
            drop-shadow(0 0 10px rgba(255,215,0,0.3));
}
```

---

## 🎯 Rekomendasi Penempatan Ornamen

### Untuk Max Visual Impact:
1. ✓ Corner ornaments (pojok-pojok) - Untuk frame
2. ✓ Between sections - Untuk pemisah visual
3. ✓ Around main content - Untuk highlight area
4. ✓ Jangan terlalu banyak di tengah - Agar tidak mengganggu readability

### Densitas Ornamen Optimal:
- **Landing Page**: 15-20 ornamen ✓
- **Quiz Page**: 4-8 ornamen (agar tidak mengganggu soal)
- **Scoreboard**: 8-12 ornamen (untuk perayaan)

---

## 🔍 Testing Ornamen

Untuk memastikan ornamen tampak baik:
1. Test di desktop (1920x1080)
2. Test di tablet (768px)
3. Test di mobile (375px)
4. Cek contrast dengan background
5. Verifikasi tidak ada yang overlap dengan text

---

## 📄 Summary Ornamen Lengkap

**Total Ornamen yang Digunakan: 32 emoji unique**

| Kategori | Jumlah | Contoh |
|----------|--------|---------|
| Space | 5 | 👨‍🚀, 🪐, ⭐, ✨, 🌍 |
| Sains | 6 | 🔬, 🔭, ⚗️, 🧬, ⚛️, 🧪 |
| Sekolah | 7 | 📚, ✏️, 🖊️, 📖, 🎓, 📐, 💡 |
| Alam | 4 | 🌿, 🍃, 🌱, 🌾 |
| Perayaan | 4 | 🎉, 🎊, 🏆, 🌟 |
| Misc | 6 | 👩‍🚀, 👏, dan lainnya |

---

**Last Updated**: April 2026
**Version**: 1.1 - Enhanced with Science & School Themes ✨
