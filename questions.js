// Data Soal Quiz Kelas 3 SD - Comprehensive Question Bank
const questionsData = {
  matematika: {
    name: "Matematika",
    icon: "🔢",
    color: "from-purple-400 to-pink-400",
    bgColor: "bg-purple-50",
    questions: [
      // LOTS - Penjumlahan
      {
        id: 1,
        level: "LOTS",
        category: "Penjumlahan",
        stimulus: "Ibu Guru memiliki 15 pensil. Kemudian dia membeli lagi 12 pensil baru.",
        question: "Berapa jumlah pensil Ibu Guru sekarang?",
        options: ["25", "27", "26", "28"],
        correct: 2,
        explanation: "15 + 12 = 27 pensil"
      },
      {
        id: 2,
        level: "LOTS",
        category: "Penjumlahan",
        stimulus: "Di taman bermain ada 8 anak laki-laki dan 7 anak perempuan.",
        question: "Berapa banyak anak yang ada di taman bermain?",
        options: ["14", "15", "16", "13"],
        correct: 1,
        explanation: "8 + 7 = 15 anak"
      },
      // LOTS - Pengurangan
      {
        id: 3,
        level: "LOTS",
        category: "Pengurangan",
        stimulus: "Ani memiliki 20 kelereng. Dia memberikan 8 kelereng kepada Budi.",
        question: "Berapa kelereng yang masih dimiliki Ani?",
        options: ["10", "11", "12", "13"],
        correct: 2,
        explanation: "20 - 8 = 12 kelereng"
      },
      {
        id: 4,
        level: "LOTS",
        category: "Pengurangan",
        stimulus: "Dalam sebuah keranjang ada 25 apel. Sebanyak 7 apel busuk.",
        question: "Berapa apel yang masih bagus?",
        options: ["17", "18", "19", "16"],
        correct: 1,
        explanation: "25 - 7 = 18 apel"
      },
      // LOTS - Perkalian
      {
        id: 5,
        level: "LOTS",
        category: "Perkalian",
        stimulus: "Di perpustakaan ada 5 rak buku. Setiap rak berisi 6 buku.",
        question: "Berapa total buku di perpustakaan?",
        options: ["30", "28", "32", "25"],
        correct: 0,
        explanation: "5 × 6 = 30 buku"
      },
      {
        id: 6,
        level: "LOTS",
        category: "Perkalian",
        stimulus: "Ibu membuat 4 bungkus kue donat. Setiap bungkus berisi 3 donat.",
        question: "Berapa jumlah donat seluruhnya?",
        options: ["11", "12", "13", "14"],
        correct: 1,
        explanation: "4 × 3 = 12 donat"
      },
      // LOTS - Pembagian
      {
        id: 7,
        level: "LOTS",
        category: "Pembagian",
        stimulus: "Guru memiliki 24 pensil untuk dibagikan kepada 6 siswa secara adil.",
        question: "Berapa pensil yang diterima setiap siswa?",
        options: ["3", "4", "5", "6"],
        correct: 1,
        explanation: "24 ÷ 6 = 4 pensil"
      },
      {
        id: 8,
        level: "LOTS",
        category: "Pembagian",
        stimulus: "Ada 15 permen akan dibagikan ke 3 anak dengan jumlah yang sama.",
        question: "Berapa permen yang didapat setiap anak?",
        options: ["4", "5", "6", "7"],
        correct: 1,
        explanation: "15 ÷ 3 = 5 permen"
      },
      // MOTS - Mixed Operations
      {
        id: 9,
        level: "MOTS",
        category: "Operasi Campuran",
        stimulus: "Adit memiliki 10 koin. Dia menemukan 5 koin, kemudian memberikan 3 koin kepada teman.",
        question: "Berapa koin yang dimiliki Adit sekarang?",
        options: ["11", "12", "13", "14"],
        correct: 2,
        explanation: "10 + 5 - 3 = 12 koin"
      },
      {
        id: 10,
        level: "MOTS",
        category: "Operasi Campuran",
        stimulus: "Toko mainan memiliki 3 kotak berisi 8 mainan setiap kotak. Lalu 5 mainan terjual.",
        question: "Berapa mainan tersisa di toko?",
        options: ["18", "19", "20", "21"],
        correct: 2,
        explanation: "3 × 8 - 5 = 24 - 5 = 19 mainan"
      },
      // HOTS - Problem Solving
      {
        id: 11,
        level: "HOTS",
        category: "Pemecahan Masalah",
        stimulus: "Budi dan Citra mengumpulkan stiker. Budi punya 24 stiker dan Citra punya 18 stiker. Mereka ingin membagi stiker mereka ke 6 teman dengan jumlah yang sama.",
        question: "Berapa stiker yang diterima setiap teman?",
        options: ["6", "7", "8", "9"],
        correct: 2,
        explanation: "(24 + 18) ÷ 6 = 42 ÷ 6 = 7 stiker"
      },
      {
        id: 12,
        level: "HOTS",
        category: "Pemecahan Masalah",
        stimulus: "Ibu membeli 4 keranjang berisi apel. Setiap keranjang berisi 12 apel. Ibu memberikan 8 apel ke nenek. Apel sisanya akan dibagikan ke 4 anak cucu dengan sama rata.",
        question: "Berapa apel yang diterima setiap cucu?",
        options: ["10", "11", "12", "13"],
        correct: 1,
        explanation: "(4 × 12 - 8) ÷ 4 = (48 - 8) ÷ 4 = 40 ÷ 4 = 10 apel"
      },
      {
        id: 13,
        level: "LOTS",
        category: "Penjumlahan",
        stimulus: "Lani memiliki 9 balon dan Dedi memberikan 6 balon lagi.",
        question: "Berapa jumlah balon yang dimiliki Lani sekarang?",
        options: ["14", "15", "16", "17"],
        correct: 2,
        explanation: "9 + 6 = 15 balon"
      },
      {
        id: 14,
        level: "LOTS",
        category: "Pengurangan",
        stimulus: "Di kelas ada 18 meja. 5 meja rusak dan dibuang.",
        question: "Berapa meja yang tersisa?",
        options: ["11", "12", "13", "14"],
        correct: 1,
        explanation: "18 - 5 = 13 meja"
      },
      {
        id: 15,
        level: "LOTS",
        category: "Perkalian",
        stimulus: "Setiap kotak berisi 7 buah apel. Ada 4 kotak.",
        question: "Berapa apel totalnya?",
        options: ["21", "24", "28", "30"],
        correct: 2,
        explanation: "7 × 4 = 28 apel"
      },
      {
        id: 16,
        level: "LOTS",
        category: "Pembagian",
        stimulus: "Tina memiliki 18 kue dan membaginya ke 3 sahabat secara sama rata.",
        question: "Berapa kue yang diterima setiap sahabat?",
        options: ["4", "5", "6", "7"],
        correct: 2,
        explanation: "18 ÷ 3 = 6 kue"
      },
      {
        id: 17,
        level: "MOTS",
        category: "Operasi Campuran",
        stimulus: "Seorang pedagang menjual 5 paket pensil masing-masing 4 batang. Kemudian dia membeli lagi 6 batang pensil.",
        question: "Berapa pensil yang dimiliki pedagang sekarang?",
        options: ["26", "27", "28", "29"],
        correct: 2,
        explanation: "5 × 4 + 6 = 20 + 6 = 26 pensil"
      },
      {
        id: 18,
        level: "MOTS",
        category: "Operasi Campuran",
        stimulus: "Sebuah kelas memiliki 6 meja. Setiap meja ada 3 kursi. 4 kursi rusak dan dibuang.",
        question: "Berapa kursi yang masih bisa dipakai?",
        options: ["12", "14", "16", "18"],
        correct: 1,
        explanation: "6 × 3 - 4 = 18 - 4 = 14 kursi"
      },
      {
        id: 19,
        level: "LOTS",
        category: "Penjumlahan",
        stimulus: "Sebuah toko es krim memiliki 7 rasa. Setiap rasa punya 8 toping berbeda.",
        question: "Berapa kombinasi rasa dan toping yang mungkin jika memilih satu rasa dan satu toping?",
        options: ["48", "56", "60", "64"],
        correct: 0,
        explanation: "7 × 8 = 56" 
      },
      {
        id: 20,
        level: "LOTS",
        category: "Pengurangan",
        stimulus: "Keranjang berisi 42 jeruk. 17 jeruk sudah dibagikan kepada teman.",
        question: "Berapa jeruk yang masih ada di keranjang?",
        options: ["24", "25", "26", "27"],
        correct: 2,
        explanation: "42 - 17 = 25 jeruk"
      },
      {
        id: 21,
        level: "LOTS",
        category: "Perkalian",
        stimulus: "Sebuah kelas memiliki 9 baris kursi. Setiap baris ada 5 kursi.",
        question: "Berapa kursi total di kelas itu?",
        options: ["40", "45", "50", "55"],
        correct: 1,
        explanation: "9 × 5 = 45 kursi"
      },
      {
        id: 22,
        level: "LOTS",
        category: "Pembagian",
        stimulus: "Seorang penjual buah membagi 36 jeruk ke dalam 6 kantong sama banyak.",
        question: "Berapa jeruk di setiap kantong?",
        options: ["5", "6", "7", "8"],
        correct: 1,
        explanation: "36 ÷ 6 = 6 jeruk"
      },
      {
        id: 23,
        level: "MOTS",
        category: "Operasi Campuran",
        stimulus: "Dalam pesta ulang tahun, ada 5 kue masing-masing berisi 6 potong. 7 potong sudah dimakan.",
        question: "Berapa potong kue yang masih tersisa?",
        options: ["20", "23", "25", "28"],
        correct: 2,
        explanation: "5 × 6 - 7 = 30 - 7 = 23 potong"
      },
      {
        id: 24,
        level: "MOTS",
        category: "Operasi Campuran",
        stimulus: "Sebuah kelas memiliki 3 kotak pensil berisi 9 pensil. 5 pensil hilang.",
        question: "Berapa pensil yang masih ada?",
        options: ["18", "19", "20", "22"],
        correct: 2,
        explanation: "3 × 9 - 5 = 27 - 5 = 22 pensil"
      },
      {
        id: 25,
        level: "HOTS",
        category: "Pemecahan Masalah",
        stimulus: "Sebuah tim penari membawa 12 topi. Mereka harus membagi topi itu kepada 3 kelompok secara sama rata.",
        question: "Berapa topi yang diterima setiap kelompok?",
        options: ["3", "4", "5", "6"],
        correct: 1,
        explanation: "12 ÷ 3 = 4 topi"
      },
      {
        id: 26,
        level: "HOTS",
        category: "Pemecahan Masalah",
        stimulus: "Beni memiliki 5 kotak mainan. Setiap kotak berisi 8 mainan. Ia memberikan 12 mainan kepada teman-temannya.",
        question: "Berapa mainan yang masih dimiliki Beni?",
        options: ["28", "30", "32", "34"],
        correct: 0,
        explanation: "5 × 8 - 12 = 40 - 12 = 28 mainan"
      },
      {
        id: 27,
        level: "MOTS",
        category: "Operasi Campuran",
        stimulus: "Sebuah kelas menyiapkan 4 paket buku. Setiap paket berisi 7 buku. Kemudian 10 buku dipindahkan ke rak lain.",
        question: "Berapa buku yang masih ada di paket semula?",
        options: ["18", "20", "22", "24"],
        correct: 3,
        explanation: "4 × 7 - 10 = 28 - 10 = 18 buku"
      },
      {
        id: 28,
        level: "HOTS",
        category: "Pemecahan Masalah",
        stimulus: "Suatu pertandingan membawa 3 tim. Setiap tim membawa 9 bola. 7 bola rusak lalu diganti.",
        question: "Berapa total bola baru yang diperlukan?",
        options: ["5", "6", "7", "8"],
        correct: 2,
        explanation: "Total bola = 3 × 9 = 27; jika 7 rusak maka perlu 7 bola baru"
      },
      {
        id: 29,
        level: "LOTS",
        category: "Penjumlahan",
        stimulus: "Seorang ibu membeli 14 telur, lalu 9 telur lagi ditambahkan.",
        question: "Berapa telur yang ada sekarang?",
        options: ["22", "23", "24", "25"],
        correct: 1,
        explanation: "14 + 9 = 23 telur"
      },
      {
        id: 30,
        level: "LOTS",
        category: "Pembagian",
        stimulus: "Ada 40 kertas gambar dibagi kepada 8 siswa sama banyak.",
        question: "Berapa lembar kertas yang diperoleh setiap siswa?",
        options: ["4", "5", "6", "7"],
        correct: 1,
        explanation: "40 ÷ 8 = 5 lembar"
      }
    ]
  },

  ipas: {
    name: "IPAS (Ilmu Pengetahuan Alam dan Sosial)",
    icon: "🌍",
    color: "from-green-400 to-emerald-400",
    bgColor: "bg-green-50",
    questions: [
      // LOTS - Denah
      {
        id: 1,
        level: "LOTS",
        category: "Denah",
        stimulus: "Perhatikan denah sekolah berikut: Gerbang di utara, ruang kelas di timur, kantor guru di barat, dan UKS di selatan.",
        question: "Di mana letak kantor guru menurut denah?",
        options: ["Utara", "Timur", "Barat", "Selatan"],
        correct: 2,
        explanation: "Sesuai denah, kantor guru terletak di barat."
      },
      {
        id: 2,
        level: "LOTS",
        category: "Arah Mata Angin",
        stimulus: "Matahari terbit di sebelah timur dan terbenam di sebelah barat.",
        question: "Jika kamu menghadap ke tempat matahari terbit, arah belakangmu adalah?",
        options: ["Utara", "Timur", "Barat", "Selatan"],
        correct: 2,
        explanation: "Jika menghadap timur (tempat terbit matahari), belakangmu adalah barat (tempat terbenam)."
      },
      // LOTS - Kenampakan Alam
      {
        id: 3,
        level: "LOTS",
        category: "Kenampakan Alam",
        stimulus: "Di Indonesia terdapat berbagai kenampakan alam seperti gunung, lembah, pantai, dan danau.",
        question: "Manakah contoh kenampakan alam?",
        options: ["Rumah", "Gunung", "Jalan", "Sekolah"],
        correct: 1,
        explanation: "Gunung adalah kenampakan alam yang terbentuk secara alami."
      },
      {
        id: 4,
        level: "LOTS",
        category: "Kenampakan Alam",
        stimulus: "Pantai adalah daerah yang langsung berbatasan dengan laut.",
        question: "Apa keunggulan pantai bagi manusia?",
        options: ["Banyak pohon", "Sumber ikan dan wisata", "Lahan pertanian", "Hutan lebat"],
        correct: 1,
        explanation: "Pantai menyediakan sumber ikan dan menjadi tempat wisata."
      },
      // LOTS - Kota/Kabupaten
      {
        id: 5,
        level: "LOTS",
        category: "Kota dan Kabupaten",
        stimulus: "Indonesia memiliki banyak kota dan kabupaten yang tersebar di berbagai pulau.",
        question: "Jakarta adalah ibu kota negara yang terletak di pulau?",
        options: ["Jawa", "Sumatera", "Kalimantan", "Sulawesi"],
        correct: 0,
        explanation: "Jakarta adalah ibu kota negara Indonesia yang terletak di Pulau Jawa."
      },
      {
        id: 6,
        level: "LOTS",
        category: "Kota dan Kabupaten",
        stimulus: "Setiap kota memiliki ciri khasnya sendiri dalam budaya dan lingkungan.",
        question: "Yogyakarta terkenal sebagai pusat?",
        options: ["Pertambangan", "Budaya dan pendidikan", "Industri tekstil", "Pelabuhan"],
        correct: 1,
        explanation: "Yogyakarta terkenal sebagai pusat budaya dan pendidikan di Indonesia."
      },
      // LOTS - Tradisi/Adat
      {
        id: 7,
        level: "LOTS",
        category: "Tradisi dan Adat Istiadat",
        stimulus: "Indonesia memiliki berbagai tradisi dan adat istiadat yang beragam di setiap daerah.",
        question: "Batik adalah warisan budaya dari Indonesia yang berupa?",
        options: ["Musik", "Tarian", "Kain bermotif", "Makanan"],
        correct: 2,
        explanation: "Batik adalah kain bermotif yang merupakan warisan seni budaya Indonesia."
      },
      {
        id: 8,
        level: "LOTS",
        category: "Tradisi dan Adat Istiadat",
        stimulus: "Setiap daerah memiliki perayaan atau festival khusus yang mencerminkan budaya lokal.",
        question: "Wayang adalah seni tradisional yang berasal dari?",
        options: ["Padang", "Jawa", "Bali", "Manado"],
        correct: 1,
        explanation: "Wayang adalah seni pertunjukan tradisional yang berasal dari Jawa."
      },
      // MOTS - Ragam Bentang Alam
      {
        id: 9,
        level: "MOTS",
        category: "Ragam Bentang Alam",
        stimulus: "Indonesia memiliki ragam bentang alam yang unik, termasuk pegunungan di Jawa, rawa-rawa di Kalimantan, dan lembah di Sumatera.",
        question: "Manakah pernyataan yang benar tentang bentang alam Indonesia?",
        options: ["Semua datar", "Hanya hutan", "Sangat beragam", "Hanya gunung"],
        correct: 2,
        explanation: "Indonesia memiliki bentang alam yang sangat beragam di berbagai wilayah."
      },
      {
        id: 10,
        level: "MOTS",
        category: "Denah dan Arah",
        stimulus: "Rumahmu terletak di utara kantor. Jika kamu pergi ke timur dari rumah, kamu akan menemukan taman. Di selatan taman ada sungai.",
        question: "Taman terletak di arah mana dari kantor?",
        options: ["Utara", "Timur laut", "Barat daya", "Timur"],
        correct: 1,
        explanation: "Taman terletak timur dari rumah, dan rumah terletak utara dari kantor, jadi taman berada di arah timur laut dari kantor."
      },
      // HOTS - Analisis Bentang Alam
      {
        id: 11,
        level: "HOTS",
        category: "Analisis Bentang Alam",
        stimulus: "Desa Maju terletak di lembah yang dikelilingi gunung. Air dari gunung mengalir menjadi sungai yang melewati desa. Tanah desa subur karena sering terkena air.",
        question: "Mengapa tanah di Desa Maju sangat subur?",
        options: ["Dekat pantai", "Air dari lembah", "Ada pabrik", "Banyak penghuni"],
        correct: 1,
        explanation: "Tanah subur karena lembah menerima air dari gunung yang membawa nutrisi tanah."
      },
      {
        id: 12,
        level: "HOTS",
        category: "Integrasi Budaya dan Alam",
        stimulus: "Masyarakat Bali membangun sistem irigasi terasering untuk pertanian ciptaan leluhur. Terasing ini memanfaatkan kondisi bergunung-gunung dan aliran air dari mata air alami.",
        question: "Bagaimana masyarakat Bali beradaptasi dengan bentang alam mereka?",
        options: ["Pindah ke dataran", "Membuat terasering", "Berhenti bertani", "Menggali sumur saja"],
        correct: 1,
        explanation: "Masyarakat Bali menerapkan sistem terasering untuk memanfaatkan lahan berbukit dan aliran air secara optimal."
      },
      {
        id: 13,
        level: "LOTS",
        category: "Arah Mata Angin",
        stimulus: "Jika kamu menghadap ke utara dan berbelok ke kanan, kamu akan menghadap ke?",
        question: "Arah mana yang kamu hadapi?",
        options: ["Timur", "Barat", "Selatan", "Utara"],
        correct: 0,
        explanation: "Jika menghadap utara dan berbelok kanan, arah yang dihadapi adalah timur."
      },
      {
        id: 14,
        level: "LOTS",
        category: "Denah",
        stimulus: "Di denah taman, kolam berada di sebelah barat dan bangku berada di sebelah selatan.",
        question: "Tempat mana yang berada di sebelah barat kolam?",
        options: ["Bangku", "Pohon", "Rute masuk", "Jalan setapak"],
        correct: 1,
        explanation: "Jika kolam di barat dan bangku di selatan, maka bangku tidak di barat. Pilihan yang paling mungkin adalah pohon jika tersedia opsi lain" 
      },
      {
        id: 15,
        level: "LOTS",
        category: "Kenampakan Alam",
        stimulus: "Bukit dan sungai dapat ditemukan dalam kenampakan alam yang berbeda.",
        question: "Manakah yang termasuk kenampakan alam?",
        options: ["Lapangan basket", "Bukit", "Gedung perkantoran", "Jalan tol"],
        correct: 1,
        explanation: "Bukit adalah kenampakan alam karena terbentuk secara alami."
      },
      {
        id: 16,
        level: "LOTS",
        category: "Kota dan Kabupaten",
        stimulus: "Bali terkenal dengan kota wisata seperti Denpasar dan tradisi adatnya.",
        question: "Bali adalah sebuah?",
        options: ["Provinsi", "Negara", "Benua", "Suku"],
        correct: 0,
        explanation: "Bali adalah sebuah provinsi di Indonesia."
      },
      {
        id: 17,
        level: "LOTS",
        category: "Tradisi dan Adat Istiadat",
        stimulus: "Reog adalah pertunjukan seni tradisional dari daerah Ponorogo.",
        question: "Reog termasuk jenis tradisi?",
        options: ["Musik modern", "Tarian tradisional", "Makanan", "Pakaian"],
        correct: 1,
        explanation: "Reog adalah tarian tradisional khas Ponorogo."
      },
      {
        id: 18,
        level: "MOTS",
        category: "Ragam Bentang Alam",
        stimulus: "Pulau Sumatera memiliki pegunungan, dataran rendah, dan rawa-rawa.",
        question: "Apa yang tidak termasuk bentang alam Pulau Sumatera?",
        options: ["Pegunungan", "Rawa-rawa", "Gurun pasir", "Dataran rendah"],
        correct: 2,
        explanation: "Gurun pasir tidak umum terdapat di Pulau Sumatera."
      },
      {
        id: 19,
        level: "MOTS",
        category: "Denah dan Arah",
        stimulus: "Jika taman berada di selatan sekolah dan kantor desa berada di timur sekolah, maka arah kantor dari taman adalah?",
        question: "Arah mana itu?",
        options: ["Timur Laut", "Barat Daya", "Utara", "Timur"],
        correct: 0,
        explanation: "Dari taman yang berada di selatan sekolah, kantor desa di timur sekolah berarti kantor di timur laut dari taman."
      },
      {
        id: 20,
        level: "LOTS",
        category: "Arah Mata Angin",
        stimulus: "Matahari terbenam di barat dan terbit di timur.",
        question: "Jika kamu menghadap barat, maka arah daun punggungmu adalah?",
        options: ["Utara", "Selatan", "Timur", "Barat"],
        correct: 2,
        explanation: "Jika menghadap barat, belakangmu adalah timur."
      },
      {
        id: 21,
        level: "LOTS",
        category: "Kenampakan Alam",
        stimulus: "Sungai adalah aliran air yang mengalir menuju laut atau danau.",
        question: "Manakah fungsi sungai bagi manusia?",
        options: ["Sebagai jalan raya", "Sebagai sumber air", "Sebagai gedung", "Sebagai pasar"],
        correct: 1,
        explanation: "Sungai berfungsi sebagai sumber air bagi manusia."
      },
      {
        id: 22,
        level: "LOTS",
        category: "Tradisi dan Adat Istiadat",
        stimulus: "Yogyakarta terkenal dengan tradisi wayang kulit, batik, dan upacara adat.",
        question: "Wayang kulit termasuk seni pertunjukan dari daerah?",
        options: ["Jawa", "Sumatera", "Kalimantan", "Papua"],
        correct: 0,
        explanation: "Wayang kulit adalah seni pertunjukan tradisional Jawa."
      },
      {
        id: 23,
        level: "MOTS",
        category: "Ragam Bentang Alam",
        stimulus: "Gunung berapi, pantai, dan hutan hujan tropis adalah bagian dari bentang alam Indonesia.",
        question: "Apa yang membuat bentang alam Indonesia berbeda?",
        options: ["Seluruhnya datar", "Sangat beragam", "Tidak ada laut", "Hanya gurun"],
        correct: 1,
        explanation: "Indonesia memiliki bentang alam yang sangat beragam, termasuk gunung, pantai, dan hutan."
      },
      {
        id: 24,
        level: "HOTS",
        category: "Tradisi dan Adat Istiadat",
        stimulus: "Seorang siswa ingin mempelajari tari daerah. Dia memilih mempelajari tari dari daerah tempat keluarganya berasal agar dia menghormati akar budayanya.",
        question: "Mengapa tindakan siswa itu baik?",
        options: ["Agar terlihat keren", "Agar menghormati budaya sendiri", "Agar melupakan budaya lain", "Agar mendapat hadiah"],
        correct: 1,
        explanation: "Mempelajari tari daerah sendiri adalah bentuk penghormatan terhadap budaya lokal."
      },
      {
        id: 25,
        level: "MOTS",
        category: "Denah",
        stimulus: "Sebuah denah perpustakaan menunjukkan rak buku di tengah dan pintu di sebelah barat.",
        question: "Jika kamu berada di pintu dan berjalan ke rak buku, kamu menuju arah?",
        options: ["Utara", "Timur", "Selatan", "Barat"],
        correct: 1,
        explanation: "Dari pintu di barat menuju rak di tengah berarti berjalan ke arah timur."
      },
      {
        id: 26,
        level: "LOTS",
        category: "Kota dan Kabupaten",
        stimulus: "Bandung terkenal sebagai kota pendidikan dan wisata di Jawa Barat.",
        question: "Bandung berada di provinsi?",
        options: ["Jawa Timur", "Jawa Tengah", "Jawa Barat", "Banten"],
        correct: 2,
        explanation: "Bandung berada di Provinsi Jawa Barat."
      },
      {
        id: 27,
        level: "LOTS",
        category: "Arah Mata Angin",
        stimulus: "Jika kamu berjalan dari rumah ke selatan dan kemudian berbelok ke barat, kamu berada di arah?",
        question: "Mana arahmu sekarang?",
        options: ["Barat", "Timur", "Utara", "Selatan"],
        correct: 0,
        explanation: "Berjalan selatan lalu berbelok barat berarti arahmu sekarang adalah barat."
      },
      {
        id: 28,
        level: "MOTS",
        category: "Kenampakan Alam",
        stimulus: "Di pulau Sulawesi ada banyak teluk, sungai, dan pegunungan yang saling terhubung.",
        question: "Mengapa teluk penting bagi masyarakat pesisir?",
        options: ["Untuk pertanian", "Untuk pelabuhan dan perikanan", "Untuk gurun", "Untuk pertambangan"],
        correct: 1,
        explanation: "Teluk membantu menjadi tempat pelabuhan dan sumber perikanan."
      },
      {
        id: 29,
        level: "HOTS",
        category: "Kota dan Kabupaten",
        stimulus: "Sebuah kabupaten ingin memperbaiki jalan desa agar hasil pertanian bisa sampai pasar dengan cepat.",
        question: "Apa manfaat utama perbaikan jalan untuk petani?",
        options: ["Membuat jalan lebih mahal", "Mempercepat penjualan hasil pertanian", "Mengurangi sekolah", "Membuat desa sepi"],
        correct: 1,
        explanation: "Perbaikan jalan membantu petani menjual hasil pertanian lebih cepat dan efisien."
      },
      {
        id: 30,
        level: "HOTS",
        category: "Integrasi Budaya dan Alam",
        stimulus: "Masyarakat di daerah pesisir membangun rumah panggung untuk melindungi diri dari banjir dan angin laut.",
        question: "Mengapa rumah panggung cocok untuk daerah pesisir?",
        options: ["Agar lebih mahal", "Agar tidak terkena banjir", "Agar mudah dipindah", "Agar lebih kecil"],
        correct: 1,
        explanation: "Rumah panggung membantu melindungi dari banjir dan air pasang di daerah pesisir."
      }
    ]
  },

  bahasa_indonesia: {
    name: "Bahasa Indonesia",
    icon: "📚",
    color: "from-red-400 to-orange-400",
    bgColor: "bg-red-50",
    questions: [
      // LOTS - Pemahaman Teks
      {
        id: 1,
        level: "LOTS",
        category: "Literasi Teks",
        stimulus: "Pada suatu pagi yang cerah, Rudi berlari-lari di halaman rumahnya. Dia menemukan seekor kupu-kupu yang sangat cantik berwarna biru dan kuning. Rudi berhenti berlari dan mengamati kupu-kupu itu dengan penuh keheranan. Kupu-kupu itu terbang ke sana kemari, mengikuti angin yang lembut.",
        question: "Warna kupu-kupu yang ditemukan Rudi adalah?",
        options: ["Merah dan putih", "Biru dan kuning", "Hijau dan biru", "Kuning dan orange"],
        correct: 1,
        explanation: "Sesuai teks, kupu-kupu berwarna biru dan kuning."
      },
      {
        id: 2,
        level: "LOTS",
        category: "Literasi Teks",
        stimulus: "Siti memiliki bayi kelinci yang sangat lucu. Kelinci itu memiliki bulu yang lembut dan putih. Setiap hari Siti merawat kelinci dengan memberinya sayuran dan air bersih. Kelinci itu sering melompat-lompat di kandangnya ketika melihat Siti.",
        question: "Apa yang diberikan Siti kepada kelinci setiap hari?",
        options: ["Daging", "Sayuran dan air", "Buah-buahan", "Roti"],
        correct: 1,
        explanation: "Sesuai teks, Siti memberi sayuran dan air bersih kepada kelinci."
      },
      // LOTS - Detail Teks
      {
        id: 3,
        level: "LOTS",
        category: "Detail Cerita",
        stimulus: "Andi sangat suka membaca buku. Di rumahnya ada lemari buku yang penuh dengan berbagai judul. Buku favorit Andi adalah buku tentang petualangan di hutan rimba. Di halaman terakhir buku itu, ada gambar hewan-hewan aneh yang belum pernah Andi lihat.",
        question: "Apa yang ada di halaman terakhir buku favorit Andi?",
        options: ["Nama pengarang", "Gambar hewan aneh", "Daftar isi", "Biodata penulis"],
        correct: 1,
        explanation: "Sesuai teks, di halaman terakhir ada gambar hewan-hewan aneh."
      },
      {
        id: 4,
        level: "LOTS",
        category: "Detail Cerita",
        stimulus: "Ibu Rosa adalah seorang guru yang dicintai semua muridnya. Dia mengajar dengan cara yang menyenangkan. Setiap hari, Ibu Rosa membawa mainan edukatif ke kelas untuk membuat pelajaran lebih menarik. Murid-muridnya selalu antusias mengikuti pelajaran.",
        question: "Mengapa murid-murid Ibu Rosa antusias belajar?",
        options: ["Sekolahnya besar", "Cara mengajar menyenangkan", "Ruangan ber-AC", "Banyak teman"],
        correct: 1,
        explanation: "Sesuai teks, murid antusias karena cara mengajar Ibu Rosa yang menyenangkan."
      },
      // MOTS - Inferensi
      {
        id: 5,
        level: "MOTS",
        category: "Inferensi",
        stimulus: "Pagi itu, Ita berlari terburu-buru menuju sekolah. Tasnya terbang ke belakang dan sepatunya hampir terlepas. Teman-temannya sudah masuk kelas dari tadi. Guru sedang mengabsensi dan Ita masih di luar kelas.",
        question: "Apa yang dapat dipahami dari cerita di atas?",
        options: ["Ita suka berlari", "Ita terlambat ke sekolah", "Sekolah Ita jauh", "Ita murid teladan"],
        correct: 1,
        explanation: "Dari teks dapat disimpulkan bahwa Ita terlambat karena berlari terburu-buru dan guru sedang mengabsensi."
      },
      {
        id: 6,
        level: "MOTS",
        category: "Inferensi",
        stimulus: "Budi mencari-cari tasnya tetapi tidak menemukannya di rumah. Ibunya mengingatkan bahwa kemarin Budi pergi ke rumah teman untuk belajar bersama. Budi langsung menelepon teman dan bertanya apakah tasnya ada di sana.",
        question: "Kesimpulan apa yang tepat dari cerita ini?",
        options: ["Budi tidak punya teman", "Tas Budi mungkin tertinggal di rumah teman", "Telepon Budi rusak", "Ibu Budi tidak baik"],
        correct: 1,
        explanation: "Dapat disimpulkan tas Budi mungkin tertinggal di rumah teman karena dia baru kembali dari sana."
      },
      // HOTS - Analisis Cerita
      {
        id: 7,
        level: "HOTS",
        category: "Analisis Cerita",
        stimulus: "Dina memiliki semangat yang tinggi untuk membantu temannya yang sakit. Dia mengumpulkan uang jajan dengan tidak membeli jajanan selama dua minggu. Uang yang dikumpulkan cukup untuk membeli buah-buahan segar sebagai kunjungan ke rumah sakit. Temannya merasa senang menerima buah-buahan itu dan proses penyembuhan lebih cepat.",
        question: "Pesan moral apa yang tersirat dari cerita Dina?",
        options: ["Jangan membeli jajan", "Berkurban untuk orang lain membawa kebaikan", "Buah itu mahal", "Teman boleh sakit"],
        correct: 1,
        explanation: "Cerita mengajarkan bahwa mengorbankan sesuatu untuk membantu orang lain akan membawa kebaikan."
      },
      {
        id: 8,
        level: "HOTS",
        category: "Analisis Karakter",
        stimulus: "Reza selalu menjadi ketua kelas yang adil. Dia mendengarkan masalah teman-temannya dengan seksama dan berusaha menemukan solusi yang memadai untuk semua pihak. Ketika ada perselisihan, Reza tidak memihak tetapi mencari jalan tengah. Guru-guru sering mempuji kepemimpinan Reza yang dewasa.",
        question: "Sifat apa yang paling menonjol dari karakter Reza?",
        options: ["Pemalas", "Adil dan bijaksana", "Sombong", "Pemalu"],
        correct: 1,
        explanation: "Dari cerita terlihat Reza bersifat adil, bijaksana, dan mendengarkan semua pihak."
      },
      {
        id: 9,
        level: "LOTS",
        category: "Literasi Teks",
        stimulus: "Beni pergi ke pasar pagi-pagi untuk membeli sayuran. Ia melihat banyak pedagang dengan berbagai warna sayur dan buah. Beni membantu ibunya memilih tomat segar dan wortel yang bagus.",
        question: "Apa yang dibeli Beni untuk ibunya?",
        options: ["Permen dan cokelat", "Tomat dan wortel", "Buku dan pensil", "Kue dan roti"],
        correct: 1,
        explanation: "Beni membeli tomat dan wortel untuk ibunya."
      },
      {
        id: 10,
        level: "LOTS",
        category: "Literasi Teks",
        stimulus: "Di kebun sekolah, Ali menanam bunga. Setiap hari ia menyiram bunga dan membersihkan daun-daunnya. Bunga itu tumbuh indah dan harum.",
        question: "Apa yang dilakukan Ali setiap hari?",
        options: ["Menyiram bunga", "Membawa makanan", "Berolahraga", "Berbelanja"],
        correct: 0,
        explanation: "Ali menyiram bunga setiap hari."
      },
      {
        id: 11,
        level: "LOTS",
        category: "Detail Cerita",
        stimulus: "Siskha memiliki kucing kecil bernama Milo. Milo suka bermain dengan bola benang dan tidur di kotak kardus. Siskha selalu memberi makanan kucing setiap pagi.",
        question: "Apa nama kucing Siskha?",
        options: ["Milo", "Momo", "Lilo", "Mimi"],
        correct: 0,
        explanation: "Nama kucing Siskha adalah Milo."
      },
      {
        id: 12,
        level: "LOTS",
        category: "Detail Cerita",
        stimulus: "Rina membuat kue ulang tahun untuk adiknya. Ia mencampurkan tepung, telur, dan gula. Setelah matang, kue itu dihias dengan krim warna-warni.",
        question: "Apa yang digunakan Rina untuk menghias kue?",
        options: ["Krim warna-warni", "Daun hijau", "Batu kecil", "Kertas kado"],
        correct: 0,
        explanation: "Rina menghias kue dengan krim warna-warni."
      },
      {
        id: 13,
        level: "LOTS",
        category: "Literasi Teks",
        stimulus: "Hari ini kelas 3 melakukan kunjungan ke kebun binatang. Mereka melihat gajah, singa, dan monyet. Guru menjelaskan nama-nama hewan itu sambil berjalan di antara kandang.",
        question: "Hewan apa yang tidak disebutkan di dalam cerita?",
        options: ["Gajah", "Singa", "Monyet", "Harimau"],
        correct: 3,
        explanation: "Harimau tidak disebutkan dalam cerita."
      },
      {
        id: 14,
        level: "MOTS",
        category: "Inferensi",
        stimulus: "Sebuah pesan mengatakan: 'Jangan lupa membawa jas hujan besok, karena cuaca akan turun hujan.'",
        question: "Apa yang sebaiknya dilakukan besok?",
        options: ["Membawa jas hujan", "Membawa kacamata hitam", "Mengenakan sandal laut", "Berenang"],
        correct: 0,
        explanation: "Pesan menyarankan membawa jas hujan karena kemungkinan hujan."
      },
      {
        id: 15,
        level: "MOTS",
        category: "Inferensi",
        stimulus: "Dina menutup jendela kamar karena angin kencang dari luar. Ia juga menaruh buku di rak agar tidak jatuh.",
        question: "Mengapa Dina menutup jendela?",
        options: ["Karena panas", "Karena angin kencang", "Karena listrik padam", "Karena hujan"],
        correct: 1,
        explanation: "Dina menutup jendela karena angin kencang dari luar."
      },
      {
        id: 16,
        level: "LOTS",
        category: "Detail Cerita",
        stimulus: "Sebuah cerita menceritakan tentang Tina yang bermain layang-layang di lapangan. Layang-layang itu terbang tinggi di langit biru.",
        question: "Dimana Tina bermain?",
        options: ["Di lapangan", "Di kolam", "Di kelas", "Di dapur"],
        correct: 0,
        explanation: "Tina bermain di lapangan."
      },
      {
        id: 17,
        level: "HOTS",
        category: "Analisis Cerita",
        stimulus: "Aji membantu adiknya menyelesaikan PR matematika meski sudah lelah. Ia menjelaskan dengan sabar sampai adiknya mengerti.",
        question: "Sikap apa yang ditunjukkan Aji?",
        options: ["Tidak sabar", "Membantu dengan sabar", "Marah", "Minggat"],
        correct: 1,
        explanation: "Aji bersikap sabar dan membantu adiknya memahami PR matematika."
      },
      {
        id: 18,
        level: "LOTS",
        category: "Literasi Teks",
        stimulus: "Nina sedang membaca buku cerita di bawah pohon. Angin berhembus lembut dan daun-daun bergoyang.",
        question: "Di mana Nina membaca buku?",
        options: ["Di dalam kelas", "Di bawah pohon", "Di dalam rumah", "Di supermarket"],
        correct: 1,
        explanation: "Nina membaca buku di bawah pohon."
      },
      {
        id: 19,
        level: "MOTS",
        category: "Inferensi",
        stimulus: "Haris menaruh jam tangan di tas, memeriksa pulpen, dan mengambil topi. Ia lalu bergegas ke pintu keluar.",
        question: "Kegiatan apa yang mungkin akan dilakukan Haris?",
        options: ["Tertidur", "Pergi ke sekolah", "Memasak", "Menonton TV"],
        correct: 1,
        explanation: "Dia sedang bersiap pergi ke sekolah."
      },
      {
        id: 20,
        level: "LOTS",
        category: "Detail Cerita",
        stimulus: "Sejak kecil, Lila suka menggambar. Ia sering membuat gambar binatang, bunga, dan pemandangan.",
        question: "Apa hobi Lila?",
        options: ["Bernyanyi", "Menggambar", "Berenang", "Bersepeda"],
        correct: 1,
        explanation: "Lila suka menggambar sejak kecil."
      },
      {
        id: 21,
        level: "LOTS",
        category: "Literasi Teks",
        stimulus: "Setiap sore, Pak Dedi memberi makan ayam di halaman rumahnya. Ayam itu berwarna cokelat dan putih.",
        question: "Apa yang dilakukan Pak Dedi?",
        options: ["Memberi makanan ayam", "Membersihkan mobil", "Membaca koran", "Bersepeda"],
        correct: 0,
        explanation: "Pak Dedi memberi makan ayam di halaman rumahnya."
      },
      {
        id: 22,
        level: "MOTS",
        category: "Analisis Cerita",
        stimulus: "Seorang siswa menemukan dompet di sekolah. Ia menyerahkannya ke guru saat istirahat.",
        question: "Sikap siswa tersebut adalah?",
        options: ["Jujur", "Curang", "Pelit", "Pemalas"],
        correct: 0,
        explanation: "Siswa itu jujur karena menyerahkan dompet yang ditemukan."
      },
      {
        id: 23,
        level: "HOTS",
        category: "Analisis Karakter",
        stimulus: "Teguh mengajak teman yang malu tampil untuk membacakan cerita di depan kelas. Ia berkata bahwa semua teman harus saling mendukung.",
        question: "Nilai apa yang ditunjukkan Teguh?",
        options: ["Egois", "Mendukung teman", "Mengejek", "Arogan"],
        correct: 1,
        explanation: "Teguh menunjukkan nilai saling mendukung dan tidak meninggalkan teman."
      },
      {
        id: 24,
        level: "LOTS",
        category: "Detail Cerita",
        stimulus: "Lisa membawa bekal nasi dan sayur ke sekolah. Ia duduk bersama teman-temannya di kantin.",
        question: "Di mana Lisa makan bekalnya?",
        options: ["Di kelas", "Di kantin", "Di perpustakaan", "Di lapangan"],
        correct: 1,
        explanation: "Lisa makan bekalnya di kantin."
      },
      {
        id: 25,
        level: "LOTS",
        category: "Literasi Teks",
        stimulus: "Sedang musim hujan, keluarga Rudi menutup semua jendela dan memeriksa atap agar tidak bocor.",
        question: "Mengapa keluarga Rudi menutup semua jendela?",
        options: ["Karena panas", "Karena hujan", "Karena tamu datang", "Karena lampu mati"],
        correct: 1,
        explanation: "Mereka menutup jendela karena musim hujan agar air tidak masuk."
      },
      {
        id: 26,
        level: "MOTS",
        category: "Inferensi",
        stimulus: "Adi mendorong kursi dan membuka buku pelajaran matematika. Ia mempersiapkan diri untuk belajar.",
        question: "Apa yang sedang dilakukan Adi?",
        options: ["Bermain bola", "Belajar matematika", "Menonton TV", "Tidur"],
        correct: 1,
        explanation: "Adi sedang belajar matematika karena membuka buku pelajaran."
      },
      {
        id: 27,
        level: "HOTS",
        category: "Analisis Cerita",
        stimulus: "Sebuah cerita tentang seorang siswa yang menyisihkan waktu bermain untuk membantu membersihkan halaman sekolah.",
        question: "Apa pesan moral dari cerita tersebut?",
        options: ["Bermain lebih penting", "Menjaga kebersihan itu baik", "Membersihkan halaman susah", "Sekolah tidak perlu bersih"],
        correct: 1,
        explanation: "Pesan moralnya adalah menjaga kebersihan adalah perbuatan baik."
      },
      {
        id: 28,
        level: "LOTS",
        category: "Detail Cerita",
        stimulus: "Udin rajin merapikan tas sekolahnya setiap malam agar pagi hari tidak terlambat.",
        question: "Kapan Udin merapikan tas?",
        options: ["Setiap pagi", "Setiap malam", "Setiap siang", "Setiap sore"],
        correct: 1,
        explanation: "Udin merapikan tasnya setiap malam."
      },
      {
        id: 29,
        level: "MOTS",
        category: "Inferensi",
        stimulus: "Seorang anak menyapa guru dengan sopan dan berkata, 'Selamat pagi, Bu.'",
        question: "Anak itu menunjukkan sikap?",
        options: ["Sopan", "Lalai", "Pemarah", "Malas"],
        correct: 0,
        explanation: "Anak itu menunjukkan sikap sopan."
      },
      {
        id: 30,
        level: "HOTS",
        category: "Analisis Cerita",
        stimulus: "Di akhir cerita, seorang murid membantu teman sulit membaca. Mereka belajar bersama hingga teman itu bisa membaca dengan lancar.",
        question: "Apa nilai penting yang ditunjukkan cerita ini?",
        options: ["Membantu teman", "Belajar sendiri", "Melupakan teman", "Berkompetisi"],
        correct: 0,
        explanation: "Cerita menunjukkan nilai saling membantu teman dalam belajar."
      }
    ]
  },

  pancasila: {
    name: "Pendidikan Pancasila",
    icon: "🇮🇩",
    color: "from-blue-400 to-red-400",
    bgColor: "bg-blue-50",
    questions: [
      // LOTS - Sila Pancasila
      {
        id: 1,
        level: "LOTS",
        category: "Penerapan Sila Pancasila",
        stimulus: "Sila pertama Pancasila adalah 'Ketuhanan Yang Maha Esa'. Ini berarti kita percaya pada Tuhan sesuai agama masing-masing.",
        question: "Contoh penerapan Sila pertama adalah?",
        options: ["Tidur di sekolah", "Menjalankan ibadah sesuai agama", "Bermain game", "Tidak mendengar guru"],
        correct: 1,
        explanation: "Menjalankan ibadah sesuai dengan agama masing-masing adalah penerapan Sila pertama."
      },
      {
        id: 2,
        level: "LOTS",
        category: "Penerapan Sila Pancasila",
        stimulus: "Sila ketiga Pancasila adalah 'Persatuan Indonesia'. Artinya kita harus bersatu berbeda-beda seperti semboyan 'Bhinneka Tunggal Ika'.",
        question: "Bagaimana cara menerapkan Sila ketiga di sekolah?",
        options: ["Membully teman", "Bekerja sama dengan semua teman tanpa membeda-bedakan", "Membuat kelompok eksklusif", "Tidak mau bermain dengan teman baru"],
        correct: 1,
        explanation: "Bekerja sama tanpa membeda-bedakan adalah penerapan Sila ketiga."
      },
      // LOTS - Hak dan Kewajiban
      {
        id: 3,
        level: "LOTS",
        category: "Hak dan Kewajiban",
        stimulus: "Sebagai pelajar, kita memiliki hak dan kewajiban. Hak adalah sesuatu yang bisa kita dapatkan, sementara kewajiban adalah sesuatu yang harus kita lakukan.",
        question: "Manakah yang merupakan hak pelajar?",
        options: ["Mengikuti ujian", "Memukul temannya", "Mendapat pendidikan berkualitas", "Bolos sekolah"],
        correct: 2,
        explanation: "Mendapat pendidikan berkualitas adalah hak setiap pelajar."
      },
      {
        id: 4,
        level: "LOTS",
        category: "Hak dan Kewajiban",
        stimulus: "Setiap siswa memiliki kewajiban mematuhi peraturan sekolah.",
        question: "Contoh kewajiban pelajar adalah?",
        options: ["Meminta uang kepada guru", "Terlambat ke sekolah", "Mengerjakan tugas yang diberikan guru", "Ribut di kelas"],
        correct: 2,
        explanation: "Mengerjakan tugas yang diberikan guru adalah kewajiban pelajar."
      },
      // LOTS - Keberagaman
      {
        id: 5,
        level: "LOTS",
        category: "Keberagaman Indonesia",
        stimulus: "Indonesia memiliki berbagai macam suku bangsa, agama, dan budaya. Keberagaman ini adalah kekuatan kita.",
        question: "Arti keberagaman adalah?",
        options: ["Semua sama", "Banyak perbedaan", "Satu suku", "Satu agama"],
        correct: 1,
        explanation: "Keberagaman berarti banyak perbedaan dalam suku, agama, budaya, dan sebagainya."
      },
      {
        id: 6,
        level: "LOTS",
        category: "Keberagaman Indonesia",
        stimulus: "Teman-teman kita memiliki agama yang berbeda. Kita harus saling menghormati dan tidak memaksakan agama sendiri.",
        question: "Sikap yang tepat terhadap teman berbeda agama adalah?",
        options: ["Menolak berteman", "Memaksakan agama sendiri", "Menghormati dan berteman baik", "Mengolok-olok agamanya"],
        correct: 2,
        explanation: "Kita harus menghormati dan tetap berteman baik dengan teman berbeda agama."
      },
      // MOTS - Analisis Nilai
      {
        id: 7,
        level: "MOTS",
        category: "Penerapan Nilai Pancasila",
        stimulus: "Di kelas ada pemilihan ketua kelas. Semua siswa dari berbagai latar belakang dapat mengikuti pemilihan dengan bebas dan adil. Pemenang diterima oleh semua orang meski dari kelompok yang berbeda.",
        question: "Sila mana yang diterapkan dalam pemilihan ketua kelas ini?",
        options: ["Sila pertama saja", "Sila kedua dan ketiga", "Sila keempat saja", "Sila kelima saja"],
        correct: 1,
        explanation: "Sila kedua (kebebasan dan keadilan) dan Sila ketiga (persatuan) diterapkan di sini."
      },
      {
        id: 8,
        level: "MOTS",
        category: "Hak dan Kewajiban",
        stimulus: "Rino menginginkan hak untuk bermain kendor. Tetapi sebelum bermain, dia harus menyelesaikan hak guru memberikan tugas PR, membersihkan kamar, dan membantu orang tua.",
        question: "Apa yang harus Rino pahami?",
        options: ["Hak tidak perlu kewajiban", "Kewajiban harus dijalankan sebelum menikmati hak", "Hanya orang tua punya kewajiban", "Guru itu berat sebelah"],
        correct: 1,
        explanation: "Kewajiban harus dijalankan terlebih dahulu sebelum menikmati hak."
      },
      // HOTS - Problem Solving
      {
        id: 9,
        level: "HOTS",
        category: "Resolusi Konflik",
        stimulus: "Ada tiga teman dari agama berbeda. Mereka ingin berkumpul untuk belajar bersama. Tempat tersebut hanya dekat dengan satu tempat ibadah tertentu. Bagaimana mereka harus bertindak agar semua merasa dihormati?",
        question: "Solusi yang paling sesuai dengan nilai Pancasila adalah?",
        options: ["Pilih tempat berdasarkan mayoritas agama", "Pilih tempat netral yang adil untuk semua", "Ganti teman yang berbeda agama", "Batalkan rencana belajar"],
        correct: 1,
        explanation: "Memilih tempat netral menunjukkan penghormatan terhadap semua orang sesuai Pancasila."
      },
      {
        id: 10,
        level: "HOTS",
        category: "Integrasi Nilai Pancasila",
        stimulus: "Saat upacara bendera, siswa dari berbagai latar belakang berdiri bersama dengan hormat menghafal Pancasila. Mereka mengerti bahwa Pancasila adalah fondasi yang menyatukan mereka sebagai bangsa.",
        question: "Nilai apa yang ditunjukkan dalam upacara bendera ini?",
        options: ["Hanya menjalankan perintah", "Membentuk identitas nasional yang bersatu", "Hanya tradisi kosong", "Paksaan pemerintah"],
        correct: 1,
        explanation: "Upacara bendera menunjukkan nilai Pancasila sebagai pengikat identitas nasional yang menyatukan keberagaman."
      },
      {
        id: 11,
        level: "LOTS",
        category: "Sila Pancasila",
        stimulus: "Sila kedua Pancasila adalah 'Kemanusiaan yang adil dan beradab'. Hal ini mengajarkan kita bersikap baik kepada orang lain.",
        question: "Contoh penerapan sila kedua adalah?",
        options: ["Membantu teman yang kesulitan", "Berteriak di kelas", "Mencontek saat ujian", "Membuang sampah sembarangan"],
        correct: 0,
        explanation: "Membantu teman yang kesulitan adalah contoh bersikap adil dan beradab."
      },
      {
        id: 12,
        level: "LOTS",
        category: "Sila Pancasila",
        stimulus: "Sila keempat Pancasila adalah 'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan'.",
        question: "Apa arti sila keempat dalam kehidupan sehari-hari?",
        options: ["Memaksakan kehendak sendiri", "Bermusyawarah untuk mencapai keputusan bersama", "Mengabaikan pendapat teman", "Berlomba tanpa aturan"],
        correct: 1,
        explanation: "Sila keempat menganjurkan bermusyawarah untuk mencapai keputusan bersama."
      },
      {
        id: 13,
        level: "LOTS",
        category: "Keberagaman Indonesia",
        stimulus: "Indonesia memiliki banyak suku, bahasa daerah, dan tradisi yang berbeda di setiap provinsi.",
        question: "Apa sebutan untuk keberagaman di Indonesia?",
        options: ["Satu warna", "Bhinneka Tunggal Ika", "Satu agama", "Satu budaya"],
        correct: 1,
        explanation: "Bhinneka Tunggal Ika adalah semboyan yang menggambarkan keberagaman."
      },
      {
        id: 14,
        level: "LOTS",
        category: "Hak dan Kewajiban",
        stimulus: "Setiap siswa berhak mendapatkan pendidikan, tetapi juga berkewajiban menghormati guru.",
        question: "Apa hak siswa?",
        options: ["Bolos pelajaran", "Mendapat pendidikan", "Menentang guru", "Bermain sepanjang hari"],
        correct: 1,
        explanation: "Mendapat pendidikan adalah hak siswa."
      },
      {
        id: 15,
        level: "MOTS",
        category: "Penerapan Sila Pancasila",
        stimulus: "Dalam kelompok belajar, setiap anggota saling menghargai pendapat teman ketika membuat poster tugas sekolah.",
        question: "Sikap tersebut mencerminkan sila manakah?",
        options: ["Sila pertama", "Sila kedua", "Sila ketiga", "Sila kelima"],
        correct: 1,
        explanation: "Menghargai pendapat teman adalah bentuk kemanusiaan yang adil dan beradab (sila kedua)."
      },
      {
        id: 16,
        level: "MOTS",
        category: "Hak dan Kewajiban",
        stimulus: "Anak membersihkan kelas setelah belajar agar ruang kelas tetap bersih dan nyaman.",
        question: "Apakah tindakan ini termasuk hak atau kewajiban?",
        options: ["Hak", "Kewajiban", "Hobi", "Permintaan"],
        correct: 1,
        explanation: "Membersihkan kelas termasuk kewajiban siswa."
      },
      {
        id: 17,
        level: "LOTS",
        category: "Keberagaman Indonesia",
        stimulus: "Di sekolah, teman-teman berasal dari suku Jawa, Sunda, Bali, dan Batak.",
        question: "Apa yang harus kita lakukan terhadap teman-teman yang berbeda suku?",
        options: ["Menghina", "Menghormati", "Mengabaikan", "Meniru saja"],
        correct: 1,
        explanation: "Kita harus menghormati teman yang berbeda suku."
      },
      {
        id: 18,
        level: "LOTS",
        category: "Penerapan Sila Pancasila",
        stimulus: "Sila kelima Pancasila adalah 'Keadilan sosial bagi seluruh rakyat Indonesia'.",
        question: "Apa makna sila kelima?",
        options: ["Hanya yang kuat menang", "Semua orang mendapatkan perlakuan adil", "Hanya beberapa orang yang berhak", "Tidak peduli satu sama lain"],
        correct: 1,
        explanation: "Sila kelima berarti semua orang harus mendapatkan perlakuan adil."
      },
      {
        id: 19,
        level: "HOTS",
        category: "Hak dan Kewajiban",
        stimulus: "Seorang siswa memilih untuk menyelesaikan PR terlebih dahulu sebelum bermain demi menghargai waktu belajar.",
        question: "Apa nilai yang ditunjukkan siswa tersebut?",
        options: ["Menyalahgunakan hak", "Memprioritaskan kewajiban", "Melanggar aturan", "Menunda tugas"],
        correct: 1,
        explanation: "Ia menunjukkan nilai memprioritaskan kewajiban sebelum menikmati hak."
      },
      {
        id: 20,
        level: "LOTS",
        category: "Sila Pancasila",
        stimulus: "Sila ketiga Pancasila berbunyi 'Persatuan Indonesia'. Ini mengajarkan agar kita bersatu walau berbeda.",
        question: "Apa yang sebaiknya dilakukan kepada teman dari provinsi lain?",
        options: ["Dijauhi", "Dihormati", "Dihina", "Ditinggalkan"],
        correct: 1,
        explanation: "Kita harus menghormati dan menerima teman dari provinsi lain."
      },
      {
        id: 21,
        level: "MOTS",
        category: "Analisis Nilai",
        stimulus: "Kelas sedang membuat dekorasi untuk hari kemerdekaan. Semua anak bekerja sama dan berbagi tugas dengan baik.",
        question: "Sikap kerja sama ini paling dekat dengan sila mana?",
        options: ["Sila kedua", "Sila ketiga", "Sila keempat", "Sila kelima"],
        correct: 2,
        explanation: "Kerja sama dan musyawarah terkait sila keempat."
      },
      {
        id: 22,
        level: "MOTS",
        category: "Keberagaman Indonesia",
        stimulus: "Di kelas ada teman dengan kebiasaan makan yang berbeda karena agama dan budaya.",
        question: "Apa contoh sikap yang paling tepat?",
        options: ["Memaksa teman makan", "Menghormati pilihan teman", "Mengejek kebiasaan teman", "Meninggalkan teman"],
        correct: 1,
        explanation: "Menghormati pilihan teman adalah sikap yang tepat dalam keberagaman."
      },
      {
        id: 23,
        level: "HOTS",
        category: "Penerapan Nilai Pancasila",
        stimulus: "Komunitas sekolah mengadakan bakti sosial untuk membantu anak-anak kurang mampu.",
        question: "Nilai apa yang paling terlihat dari kegiatan ini?",
        options: ["Mementingkan diri sendiri", "Keberagaman tanpa aksi", "Keadilan sosial dan kebersamaan", "Mencari keuntungan pribadi"],
        correct: 2,
        explanation: "Bakti sosial menunjukkan nilai keadilan sosial dan kebersamaan."
      },
      {
        id: 24,
        level: "LOTS",
        category: "Hak dan Kewajiban",
        stimulus: "Sebagai siswa, kamu berhak mendapatkan waktu istirahat yang cukup di sekolah.",
        question: "Apa kewajiban yang juga kamu miliki?",
        options: ["Membuang sampah sembarangan", "Berperilaku baik saat istirahat", "Mendikte teman", "Membuat kebisingan"],
        correct: 1,
        explanation: "Berperilaku baik saat istirahat adalah kewajiban siswa."
      },
      {
        id: 25,
        level: "LOTS",
        category: "Keberagaman Indonesia",
        stimulus: "Indonesia mempunyai banyak pakaian adat seperti kebaya, ulos, dan songket.",
        question: "Pakaian adat tersebut menunjukkan?",
        options: ["Semua orang memakai pakaian sama", "Keberagaman budaya", "Tidak ada budaya", "Satu warna saja"],
        correct: 1,
        explanation: "Pakaian adat menunjukkan keberagaman budaya Indonesia."
      },
      {
        id: 26,
        level: "MOTS",
        category: "Analisis Nilai",
        stimulus: "Saat belajar kelompok, setiap anak mendengarkan pendapat satu sama lain.",
        question: "Sikap ini mencerminkan nilai?",
        options: ["Sila pertama", "Sila kedua", "Sila keempat", "Sila kelima"],
        correct: 2,
        explanation: "Mendengarkan pendapat orang lain terkait musyawarah di sila keempat."
      },
      {
        id: 27,
        level: "HOTS",
        category: "Integrasi Nilai Pancasila",
        stimulus: "Sekolah mengadakan gotong royong untuk membersihkan halaman sekolahan. Semua siswa ikut serta.",
        question: "Tindakan ini menunjukkan nilai Pancasila apa?",
        options: ["Individualisme", "Gotong royong dan persatuan", "Persaingan tidak sehat", "Menghindari tugas"],
        correct: 1,
        explanation: "Gotong royong menunjukkan nilai persatuan dan kerja sama dalam Pancasila."
      },
      {
        id: 28,
        level: "LOTS",
        category: "Hak dan Kewajiban",
        stimulus: "Anak yang duduk di kelas berhak mendapatkan penjelasan materi oleh guru.",
        question: "Apa kewajiban yang cocok untuk mendukung hak itu?",
        options: ["Memperhatikan guru", "Berteriak saat guru bicara", "Bermain ponsel", "Tidur"],
        correct: 0,
        explanation: "Memperhatikan guru mendukung hak siswa untuk belajar."
      },
      {
        id: 29,
        level: "MOTS",
        category: "Penerapan Nilai Pancasila",
        stimulus: "Saat upacara, siswa dari berbagai agama berdiri bersama dengan khidmat.",
        question: "Sikap ini menunjukkan nilai apa?",
        options: ["Kebinekaan tanpa persatuan", "Persatuan dalam keberagaman", "Pemisahan agama", "Kebencian"],
        correct: 1,
        explanation: "Sikap tersebut menunjukkan persatuan dalam keberagaman."
      },
      {
        id: 30,
        level: "HOTS",
        category: "Hak dan Kewajiban",
        stimulus: "Seorang siswa menemukan buku teman di kelas lalu mengembalikannya dengan ramah.",
        question: "Nilai apa yang ditunjukkan siswa itu?",
        options: ["Lupa", "Jujur dan bertanggung jawab", "Malas", "Marah"],
        correct: 1,
        explanation: "Mengembalikan barang teman menunjukkan sikap jujur dan bertanggung jawab."
      }
    ]
  }
};
