import type { SupabaseClient } from '@supabase/supabase-js'

async function getTopikId(supabase: SupabaseClient, faseSlug: string, topikSlug: string): Promise<string> {
  const { data, error } = await supabase
    .from('topik')
    .select('id, fase!inner(slug)')
    .eq('slug', topikSlug)
    .eq('fase.slug', faseSlug)
    .single()
  if (error) throw error
  return data.id
}

interface QuizSeedData {
  faseSlug: string
  topikSlug: string
  soal: {
    question: string
    explanation: string
    order_num: number
    pilihan: { text: string; is_correct: boolean; order_num: number }[]
  }[]
}

export async function seedQuiz(supabase: SupabaseClient) {
  const quizData: QuizSeedData[] = [
    // ================================================================
    // FASE 1 — FONDASI
    // ================================================================
    {
      faseSlug: 'fase-1',
      topikSlug: 'anatomi-fungsional',
      soal: [
        {
          question: 'Nyeri yang bermula di sekitar pusar lalu berpindah ke kanan bawah dan makin parah adalah tanda khas dari kondisi apa?',
          explanation: 'Perpindahan nyeri dari pusar ke kanan bawah (fossa iliaka kanan) adalah pola klasik appendisitis. Saat apendiks mulai meradang, nyeri viseral awalnya terasa diffus di pusar. Saat inflamasi meluas ke peritoneum, nyeri menjadi lebih terlokalisasi di kanan bawah.',
          order_num: 1,
          pilihan: [
            { text: 'Batu ginjal kanan', is_correct: false, order_num: 1 },
            { text: 'Appendisitis', is_correct: true, order_num: 2 },
            { text: 'Hernia inguinal', is_correct: false, order_num: 3 },
            { text: 'Kolik ureter', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Organ apa yang paling mungkin menjadi sumber masalah jika seseorang merasakan nyeri tajam di kanan atas perut setelah makan berlemak?',
          explanation: 'Kantung empedu terletak di kanan atas perut, tepat di bawah hati. Makanan berlemak memicu kontraksi kantung empedu untuk melepaskan empedu. Jika ada batu empedu (kolelitiasis) atau radang kandung empedu (kolesistitis), kontraksi ini menyebabkan nyeri tajam yang khas.',
          order_num: 2,
          pilihan: [
            { text: 'Hati (liver)', is_correct: false, order_num: 1 },
            { text: 'Lambung', is_correct: false, order_num: 2 },
            { text: 'Kantung empedu', is_correct: true, order_num: 3 },
            { text: 'Ginjal kanan', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Apa yang dimaksud dengan "referred pain"?',
          explanation: 'Referred pain adalah fenomena di mana nyeri dirasakan di lokasi yang berbeda dari sumber masalahnya. Ini terjadi karena jalur saraf dari organ internal bergabung dengan jalur saraf dari area tubuh permukaan di tingkat yang sama di sumsum tulang belakang. Contoh klasik: nyeri serangan jantung bisa terasa di lengan kiri.',
          order_num: 3,
          pilihan: [
            { text: 'Nyeri yang sangat hebat sampai tidak bisa bergerak', is_correct: false, order_num: 1 },
            { text: 'Nyeri yang menjalar ke seluruh tubuh', is_correct: false, order_num: 2 },
            { text: 'Nyeri yang dirasakan di lokasi berbeda dari sumber masalahnya', is_correct: true, order_num: 3 },
            { text: 'Nyeri yang datang dan pergi secara berkala', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Di mana letak ginjal dalam tubuh?',
          explanation: 'Ginjal terletak di area retroperitoneal (di belakang rongga perut), di sisi kiri dan kanan tulang belakang, setinggi vertebra lumbal 1-3. Karena posisinya di belakang, nyeri ginjal biasanya dirasakan di punggung belakang bagian bawah, bukan di perut depan.',
          order_num: 4,
          pilihan: [
            { text: 'Di perut bagian depan, kanan dan kiri pusar', is_correct: false, order_num: 1 },
            { text: 'Di punggung belakang, kanan dan kiri tulang belakang', is_correct: true, order_num: 2 },
            { text: 'Di bagian bawah perut, di atas kandung kemih', is_correct: false, order_num: 3 },
            { text: 'Di rongga dada bagian bawah', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Nyeri dada kiri yang menjalar ke lengan kiri dan rahang paling sering dikaitkan dengan masalah organ apa?',
          explanation: 'Jantung dan lengan kiri berbagi jalur saraf aferen yang masuk ke sumsum tulang belakang pada level yang sama (C8–T5). Otak menginterpretasikan sinyal nyeri dari jantung sebagai berasal dari lengan kiri — ini adalah referred pain klasik serangan jantung. Nyeri yang juga menjalar ke rahang dan bahu kiri mempertegas kecurigaan ke jantung.',
          order_num: 5,
          pilihan: [
            { text: 'Paru-paru kiri', is_correct: false, order_num: 1 },
            { text: 'Lambung', is_correct: false, order_num: 2 },
            { text: 'Jantung', is_correct: true, order_num: 3 },
            { text: 'Limpa', is_correct: false, order_num: 4 },
          ],
        },
      ],
    },
    {
      faseSlug: 'fase-1',
      topikSlug: 'sistem-imun',
      soal: [
        {
          question: 'Manakah yang BUKAN merupakan tanda-tanda inflamasi akut klasik?',
          explanation: 'Empat tanda klasik inflamasi akut (tetralogi Celsus) adalah: rubor (kemerahan), tumor (pembengkakan), calor (panas), dan dolor (nyeri). Penurunan suhu tubuh bukan tanda inflamasi — justru sebaliknya, area yang meradang terasa lebih hangat.',
          order_num: 1,
          pilihan: [
            { text: 'Kemerahan (rubor)', is_correct: false, order_num: 1 },
            { text: 'Pembengkakan (tumor)', is_correct: false, order_num: 2 },
            { text: 'Penurunan suhu area yang terkena', is_correct: true, order_num: 3 },
            { text: 'Nyeri (dolor)', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Mengapa demam dianggap sebagai "alat" dalam respons imun, bukan semata-mata musuh?',
          explanation: 'Demam berfungsi sebagai mekanisme pertahanan: suhu tinggi menghambat replikasi banyak patogen, mengaktifkan dan meningkatkan efisiensi sel-sel imun, serta meningkatkan produksi interferon antiviral. Tidak semua demam perlu diturunkan segera, terutama demam ringan pada kondisi yang tidak berbahaya.',
          order_num: 2,
          pilihan: [
            { text: 'Karena demam menunjukkan bahwa sistem imun tidak bekerja', is_correct: false, order_num: 1 },
            { text: 'Karena suhu tinggi menghambat patogen dan mengaktifkan sel imun', is_correct: true, order_num: 2 },
            { text: 'Karena demam membunuh semua bakteri secara langsung', is_correct: false, order_num: 3 },
            { text: 'Karena demam mencegah penularan ke orang lain', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Apa perbedaan utama antara imunitas bawaan (innate) dan imunitas adaptif?',
          explanation: 'Imunitas bawaan adalah respons cepat (menit-jam), tidak spesifik, dan tidak memiliki memori. Imunitas adaptif lebih lambat (hari-minggu), sangat spesifik terhadap patogen tertentu, dan memiliki memori imunologis — inilah dasar vaksinasi bekerja.',
          order_num: 3,
          pilihan: [
            { text: 'Imunitas bawaan lebih efektif dari imunitas adaptif', is_correct: false, order_num: 1 },
            { text: 'Imunitas adaptif bekerja lebih cepat karena sudah terlatih', is_correct: false, order_num: 2 },
            { text: 'Imunitas adaptif spesifik dan punya memori; imunitas bawaan cepat tapi tidak spesifik', is_correct: true, order_num: 3 },
            { text: 'Keduanya bekerja dengan cara yang sama, hanya berbeda kecepatan', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Mengapa vaksin bisa memberikan perlindungan jangka panjang terhadap penyakit?',
          explanation: 'Vaksin bekerja dengan memanfaatkan memori imunologis dari sistem imun adaptif. Setelah vaksinasi, sel-B dan sel-T memori terbentuk dan bisa bertahan bertahun-tahun. Saat patogen asli masuk, sel memori ini mengenali antigen dan merespons jauh lebih cepat dan kuat dibanding respons pertama kali.',
          order_num: 4,
          pilihan: [
            { text: 'Vaksin mengandung antibiotik yang membunuh patogen', is_correct: false, order_num: 1 },
            { text: 'Vaksin memperkuat lapisan kulit sebagai barrier pertama', is_correct: false, order_num: 2 },
            { text: 'Vaksin merangsang terbentuknya sel memori imun yang siap merespons cepat', is_correct: true, order_num: 3 },
            { text: 'Vaksin mengurangi jumlah patogen di lingkungan sekitar', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Sel darah putih jenis apa yang menjadi "komandan" respons imun adaptif?',
          explanation: 'Sel T helper (CD4+) adalah koordinator utama respons imun adaptif. Mereka mengaktifkan sel B untuk memproduksi antibodi, mengaktifkan sel T sitotoksik untuk membunuh sel terinfeksi, dan mengkoordinasikan respons imun secara keseluruhan. Inilah mengapa HIV yang menyerang sel T helper menyebabkan kerusakan imun yang parah.',
          order_num: 5,
          pilihan: [
            { text: 'Sel darah merah (eritrosit)', is_correct: false, order_num: 1 },
            { text: 'Sel T helper (CD4+)', is_correct: true, order_num: 2 },
            { text: 'Trombosit', is_correct: false, order_num: 3 },
            { text: 'Sel NK (Natural Killer)', is_correct: false, order_num: 4 },
          ],
        },
      ],
    },
    {
      faseSlug: 'fase-1',
      topikSlug: 'virus-vs-bakteri',
      soal: [
        {
          question: 'Mengapa antibiotik tidak efektif untuk infeksi virus?',
          explanation: 'Antibiotik bekerja dengan menargetkan struktur atau proses yang spesifik pada bakteri (misalnya dinding sel bakteri, ribosom bakteri). Virus tidak memiliki struktur-struktur ini — virus adalah partikel kecil yang hidup di dalam sel inang dan menggunakan mesin sel inang untuk bereplikasi.',
          order_num: 1,
          pilihan: [
            { text: 'Karena virus lebih besar dari bakteri sehingga antibiotik tidak bisa menembus', is_correct: false, order_num: 1 },
            { text: 'Karena antibiotik menargetkan struktur bakteri yang tidak dimiliki virus', is_correct: true, order_num: 2 },
            { text: 'Karena virus bergerak lebih cepat dari antibiotik', is_correct: false, order_num: 3 },
            { text: 'Karena antibiotik hanya bekerja di luar sel, sementara virus ada di dalam sel', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Dari daftar berikut, mana yang paling mengarahkan ke infeksi BAKTERI daripada virus?',
          explanation: 'Ingus/sekret yang kental, kuning-hijau, dan persisten (bukan di awal sakit) lebih mengarah ke infeksi bakteri. Infeksi virus biasanya menyebabkan sekret yang lebih jernih awalnya. Gejala sistemik seperti sakit seluruh badan, demam, dan batuk kering lebih khas pada infeksi virus.',
          order_num: 2,
          pilihan: [
            { text: 'Sakit seluruh badan dan demam mendadak', is_correct: false, order_num: 1 },
            { text: 'Batuk kering tanpa dahak', is_correct: false, order_num: 2 },
            { text: 'Sekret hidung kuning-hijau kental yang persisten > 10 hari', is_correct: true, order_num: 3 },
            { text: 'Gejala yang membaik sendiri dalam 5–7 hari', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Apa risiko terbesar dari penggunaan antibiotik yang tidak diperlukan?',
          explanation: 'Resistensi antibiotik adalah ancaman kesehatan global yang serius. Ketika antibiotik digunakan tanpa perlu, bakteri yang ada di tubuh terpapar antibiotik. Beberapa bakteri bertahan karena memiliki mekanisme resistensi, dan bakteri yang resisten ini kemudian berkembang biak, membuat infeksi bakteri di masa depan sulit diobati.',
          order_num: 3,
          pilihan: [
            { text: 'Harga yang terlalu mahal', is_correct: false, order_num: 1 },
            { text: 'Antibiotik menjadi lebih keras dan berbahaya', is_correct: false, order_num: 2 },
            { text: 'Resistensi antibiotik pada bakteri', is_correct: true, order_num: 3 },
            { text: 'Sistem imun menjadi bergantung pada antibiotik', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Pilek biasa (common cold) paling sering disebabkan oleh apa?',
          explanation: 'Rhinovirus adalah penyebab tersering pilek biasa — bertanggung jawab atas 30-50% kasus. Virus ini sangat mudah menular melalui droplet dan kontak tangan-mata/hidung. Karena disebabkan virus, antibiotik sama sekali tidak diperlukan dan tidak membantu.',
          order_num: 4,
          pilihan: [
            { text: 'Bakteri Streptococcus', is_correct: false, order_num: 1 },
            { text: 'Rhinovirus', is_correct: true, order_num: 2 },
            { text: 'Jamur Candida', is_correct: false, order_num: 3 },
            { text: 'Bakteri Haemophilus influenzae', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Apa yang BENAR tentang infeksi virus pada umumnya?',
          explanation: 'Sebagian besar infeksi virus pada orang sehat bersifat self-limiting — sembuh sendiri dengan dukungan istirahat dan nutrisi yang cukup. Pengobatan antivirus spesifik hanya tersedia untuk beberapa virus (influenza, HIV, hepatitis). Penanganan utama infeksi virus adalah suportif: istirahat, hidrasi, dan obat untuk gejala jika diperlukan.',
          order_num: 5,
          pilihan: [
            { text: 'Semua infeksi virus memerlukan antivirus agar sembuh', is_correct: false, order_num: 1 },
            { text: 'Infeksi virus selalu lebih berbahaya dari infeksi bakteri', is_correct: false, order_num: 2 },
            { text: 'Sebagian besar infeksi virus sembuh sendiri dengan istirahat dan hidrasi', is_correct: true, order_num: 3 },
            { text: 'Vitamin C dosis tinggi terbukti menyembuhkan infeksi virus lebih cepat', is_correct: false, order_num: 4 },
          ],
        },
      ],
    },

    // ================================================================
    // FASE 2 — MEMBACA GEJALA
    // ================================================================
    {
      faseSlug: 'fase-2',
      topikSlug: 'tujuh-pertanyaan-klinis',
      soal: [
        {
          question: 'Apa singkatan OLDCARTS dan apa artinya?',
          explanation: 'OLDCARTS adalah mnemonik untuk menggali riwayat gejala secara sistematis: Onset (kapan mulai), Location (di mana), Duration (berapa lama), Character (seperti apa rasanya), Aggravating factors (apa yang memperparah), Relieving factors (apa yang meredakan), Timing (kapan muncul/hilang), Severity (seberapa parah, skala 1-10).',
          order_num: 1,
          pilihan: [
            { text: 'Onset, Laterality, Disease, Cause, Area, Risk, Time, Symptoms', is_correct: false, order_num: 1 },
            { text: 'Onset, Location, Duration, Character, Aggravating, Relieving, Timing, Severity', is_correct: true, order_num: 2 },
            { text: 'Origin, Locus, Diagnosis, Classification, Assessment, Response, Treatment, Score', is_correct: false, order_num: 3 },
            { text: 'Observation, Listening, Diagnosis, Care, Analysis, Research, Testing, Staging', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Pasien mengeluh sakit kepala. Pertanyaan mana yang paling penting untuk membedakan migrain dari sakit kepala tegang (tension headache)?',
          explanation: 'Character (sifat) dan lokasi nyeri adalah pembeda utama. Migrain biasanya berdenyut (throbbing), unilateral (satu sisi), disertai mual/muntah dan fotofobia/fonofobia. Tension headache biasanya terasa seperti ditekan/diikat, bilateral, dan tidak disertai mual atau sensitivitas cahaya. Menanyakan "seperti apa rasanya" dan "di mana tepatnya" sangat krusial.',
          order_num: 2,
          pilihan: [
            { text: 'Berapa lama sudah mengalami sakit kepala ini', is_correct: false, order_num: 1 },
            { text: 'Sifat nyeri (berdenyut/menekan) dan lokasinya (satu sisi/kedua sisi)', is_correct: true, order_num: 2 },
            { text: 'Apakah pasien sudah minum obat sebelumnya', is_correct: false, order_num: 3 },
            { text: 'Apakah ada riwayat keluarga dengan sakit kepala', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Dalam OLDCARTS, apa yang dimaksud dengan "Aggravating factors"?',
          explanation: 'Aggravating factors adalah faktor-faktor yang memperparah atau memperburuk gejala. Mengetahui ini membantu mempersempit diagnosis: misalnya nyeri dada yang memburuk saat menelan mengarah ke esofagus, nyeri yang memburuk saat bergerak mengarah ke masalah muskuloskeletal, nyeri uluh hati yang memburuk saat lapar mengarah ke tukak lambung.',
          order_num: 3,
          pilihan: [
            { text: 'Faktor-faktor yang menyebabkan gejala pertama kali muncul', is_correct: false, order_num: 1 },
            { text: 'Riwayat alergi pasien', is_correct: false, order_num: 2 },
            { text: 'Faktor-faktor yang membuat gejala terasa lebih parah', is_correct: true, order_num: 3 },
            { text: 'Faktor risiko penyakit kronis', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Kenapa mengetahui "Onset" gejala sangat penting dalam evaluasi medis?',
          explanation: 'Onset memberikan informasi kritis tentang sifat dan urgensi kondisi. Onset mendadak (detik-menit) seperti nyeri kepala "thunderclap" atau nyeri dada tiba-tiba lebih mengkhawatirkan dan mengarah ke kejadian vaskular akut (stroke, PE, diseksi aorta). Onset bertahap (hari-minggu-bulan) lebih mengarah ke kondisi inflamasi atau neoplastik.',
          order_num: 4,
          pilihan: [
            { text: 'Untuk menentukan berapa lama pasien harus dirawat', is_correct: false, order_num: 1 },
            { text: 'Onset mendadak vs bertahap membantu membedakan urgensi dan jenis kondisi', is_correct: true, order_num: 2 },
            { text: 'Untuk menentukan dosis obat yang tepat', is_correct: false, order_num: 3 },
            { text: 'Hanya berguna untuk menghitung durasi penyakit', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Seorang pasien mengatakan nyeri perutnya skala 7/10 tapi dia masih bisa bercanda dan tampak santai. Apa yang sebaiknya kamu lakukan?',
          explanation: 'Persepsi dan ekspresi nyeri sangat bervariasi antar individu — dipengaruhi budaya, latar belakang, toleransi, dan kondisi psikologis. Penampilan luar tidak selalu mencerminkan intensitas nyeri yang sebenarnya. Laporan subjektif pasien adalah yang paling valid. Selalu percayai laporan nyeri pasien; jangan dismiss hanya karena ekspresinya tidak sesuai ekspektasi.',
          order_num: 5,
          pilihan: [
            { text: 'Anggap nyerinya sebenarnya tidak seberat yang dikatakan', is_correct: false, order_num: 1 },
            { text: 'Percayai laporan nyeri pasien karena persepsi nyeri sangat individual', is_correct: true, order_num: 2 },
            { text: 'Minta pasien mengisi form ulang dengan lebih jujur', is_correct: false, order_num: 3 },
            { text: 'Hanya percaya laporan nyeri jika pasien tampak kesakitan', is_correct: false, order_num: 4 },
          ],
        },
      ],
    },
    {
      faseSlug: 'fase-2',
      topikSlug: 'red-flags',
      soal: [
        {
          question: 'Seorang dewasa mengalami sakit kepala yang dia gambarkan sebagai "sakit kepala paling parah seumur hidupnya" yang muncul mendadak. Apa tindakan yang tepat?',
          explanation: '"Thunderclap headache" — sakit kepala hebat yang onset mendadak dan digambarkan sebagai yang terparah seumur hidup — adalah red flag untuk perdarahan subarachnoid (SAH) sampai terbukti bukan. Ini darurat neurologis yang memerlukan CT scan segera. Jangan tunggu atau coba tangani sendiri.',
          order_num: 1,
          pilihan: [
            { text: 'Minum ibuprofen dan istirahat', is_correct: false, order_num: 1 },
            { text: 'Segera ke IGD tanpa menunggu', is_correct: true, order_num: 2 },
            { text: 'Minum air putih banyak, mungkin hanya dehidrasi', is_correct: false, order_num: 3 },
            { text: 'Pantau 24 jam, baru ke dokter kalau tidak membaik', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Bayi berusia 2 bulan mengalami demam 38.2°C. Apa yang harus dilakukan?',
          explanation: 'Bayi di bawah 3 bulan dengan demam apapun (≥ 38°C rektal) harus langsung ke IGD. Sistem imun bayi muda belum matang dan infeksi serius seperti meningitis atau sepsis bisa berkembang sangat cepat. Ini tidak boleh ditunda untuk "observasi di rumah".',
          order_num: 2,
          pilihan: [
            { text: 'Beri paracetamol dan observasi di rumah', is_correct: false, order_num: 1 },
            { text: 'Kompres dingin dan tunggu sampai demam turun', is_correct: false, order_num: 2 },
            { text: 'Segera ke IGD karena bayi < 3 bulan dengan demam adalah darurat', is_correct: true, order_num: 3 },
            { text: 'Hubungi dokter besok pagi', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Kombinasi gejala mana yang paling mengkhawatirkan dan memerlukan evaluasi IGD segera?',
          explanation: 'Demam + leher kaku + takut cahaya (fotofobia) adalah trias klasik meningitis — infeksi selaput otak yang mengancam jiwa. Kombinasi ini memerlukan evaluasi dan pengobatan segera. Keterlambatan penanganan meningitis bakterial bisa berakibat fatal atau cacat permanen.',
          order_num: 3,
          pilihan: [
            { text: 'Demam + batuk + pilek', is_correct: false, order_num: 1 },
            { text: 'Demam + mual + nafsu makan turun', is_correct: false, order_num: 2 },
            { text: 'Demam + leher kaku + takut cahaya', is_correct: true, order_num: 3 },
            { text: 'Demam + sakit tenggorokan + lemas', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Seseorang tiba-tiba tidak bisa mengangkat satu lengan, bicaranya pelo, dan sudut mulutnya miring sebelah. Apa yang harus dilakukan?',
          explanation: 'Ini adalah tanda-tanda stroke akut. Gunakan akronim FAST: Face drooping (wajah miring), Arm weakness (kelemahan lengan), Speech difficulty (bicara pelo/tidak jelas), Time to call — segera hubungi 119 atau pergi ke IGD. Setiap menit sangat berharga: dalam stroke, "time is brain".',
          order_num: 4,
          pilihan: [
            { text: 'Suruh tidur, mungkin hanya kelelahan', is_correct: false, order_num: 1 },
            { text: 'Beri minum air putih dan observasi beberapa jam', is_correct: false, order_num: 2 },
            { text: 'Segera hubungi 119 atau bawa ke IGD terdekat', is_correct: true, order_num: 3 },
            { text: 'Beri aspirin dan hubungi dokter besok', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Mana dari kondisi berikut yang BUKAN termasuk red flag dan bisa ditangani sendiri di rumah?',
          explanation: 'Pilek biasa dengan gejala ringan pada dewasa sehat — tidak ada demam tinggi, bisa makan dan minum, tidak ada sesak napas — adalah kondisi hijau yang bisa ditangani sendiri. Sementara nyeri dada, pingsan mendadak, dan darah dalam feses adalah red flags yang memerlukan evaluasi medis segera.',
          order_num: 5,
          pilihan: [
            { text: 'Nyeri dada yang muncul saat olahraga ringan', is_correct: false, order_num: 1 },
            { text: 'Pilek biasa dengan gejala ringan pada dewasa sehat', is_correct: true, order_num: 2 },
            { text: 'Pingsan mendadak tanpa penyebab jelas', is_correct: false, order_num: 3 },
            { text: 'BAB berdarah tanpa riwayat wasir', is_correct: false, order_num: 4 },
          ],
        },
      ],
    },
    {
      faseSlug: 'fase-2',
      topikSlug: 'gejala-demam',
      soal: [
        {
          question: 'Suhu berapa yang termasuk kategori demam pada orang dewasa?',
          explanation: 'Suhu normal tubuh berkisar 36.1–37.2°C (aksila). Demam didefinisikan sebagai suhu ≥ 38°C. Suhu 37.3–37.9°C dianggap subfebris (sedikit di atas normal), bukan demam penuh.',
          order_num: 1,
          pilihan: [
            { text: '37.0°C', is_correct: false, order_num: 1 },
            { text: '37.5°C', is_correct: false, order_num: 2 },
            { text: '38.0°C ke atas', is_correct: true, order_num: 3 },
            { text: '39.0°C ke atas', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Mengapa kompres HANGAT lebih disarankan daripada kompres DINGIN untuk demam?',
          explanation: 'Kompres dingin dapat menyebabkan vasokonstriksi (penyempitan pembuluh darah kulit), yang justru bisa menghambat pelepasan panas dari tubuh. Menggigil akibat kompres dingin juga bisa meningkatkan produksi panas tubuh. Kompres hangat membantu vasodilatasi dan transfer panas lebih efektif.',
          order_num: 2,
          pilihan: [
            { text: 'Karena kompres dingin bisa menyebabkan pneumonia', is_correct: false, order_num: 1 },
            { text: 'Karena kompres dingin bisa menyebabkan vasokonstriksi dan menghambat pelepasan panas', is_correct: true, order_num: 2 },
            { text: 'Karena kompres hangat membunuh bakteri penyebab demam', is_correct: false, order_num: 3 },
            { text: 'Karena kompres dingin tidak ada efeknya sama sekali', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Kapan demam pada bayi memerlukan kunjungan IGD segera, tanpa pengecualian?',
          explanation: 'Bayi di bawah 3 bulan memiliki sistem imun yang belum matang dan tidak mampu melokalisasi infeksi. Demam apapun pada bayi < 3 bulan bisa merupakan tanda infeksi serius yang memerlukan evaluasi segera. Aturan ini berlaku mutlak.',
          order_num: 3,
          pilihan: [
            { text: 'Hanya jika suhu di atas 40°C', is_correct: false, order_num: 1 },
            { text: 'Jika disertai batuk atau pilek', is_correct: false, order_num: 2 },
            { text: 'Bayi < 3 bulan dengan suhu ≥ 38°C, apapun kondisinya', is_correct: true, order_num: 3 },
            { text: 'Jika sudah lebih dari 24 jam', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Demam yang naik-turun tiap hari dengan puncak di sore/malam hari dan kembali normal di pagi hari paling sering dikaitkan dengan penyakit apa?',
          explanation: 'Pola demam remitten (naik-turun tapi tidak pernah normal) atau intermiten yang khas — terutama demam tinggi di sore/malam dan turun di pagi hari — adalah pola klasik demam tifoid (typhoid fever) yang disebabkan Salmonella typhi. Pola ini, jika berlangsung > 3-4 hari, harus mendorong evaluasi medis.',
          order_num: 4,
          pilihan: [
            { text: 'Influenza', is_correct: false, order_num: 1 },
            { text: 'Demam tifoid', is_correct: true, order_num: 2 },
            { text: 'Pilek biasa', is_correct: false, order_num: 3 },
            { text: 'Bronkitis', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Apa yang dimaksud dengan kejang demam (febrile seizure) dan kapan paling sering terjadi?',
          explanation: 'Kejang demam adalah kejang yang dipicu oleh demam tinggi (biasanya > 38.5°C), paling sering terjadi pada anak usia 6 bulan–5 tahun. Bukan disebabkan oleh infeksi otak, tapi oleh kenaikan suhu yang cepat. Kejang demam sederhana (< 15 menit, tidak berulang dalam 24 jam) biasanya tidak berbahaya jangka panjang, tapi tetap perlu evaluasi medis.',
          order_num: 5,
          pilihan: [
            { text: 'Kejang akibat infeksi otak, terjadi pada semua usia', is_correct: false, order_num: 1 },
            { text: 'Kejang yang dipicu demam tinggi, paling sering pada anak 6 bulan–5 tahun', is_correct: true, order_num: 2 },
            { text: 'Kejang epilepsi yang muncul saat tubuh sedang demam', is_correct: false, order_num: 3 },
            { text: 'Reaksi alergi terhadap obat penurun demam', is_correct: false, order_num: 4 },
          ],
        },
      ],
    },
    {
      faseSlug: 'fase-2',
      topikSlug: 'gejala-saluran-napas',
      soal: [
        {
          question: 'Batuk seperti apa yang PALING memerlukan evaluasi medis segera?',
          explanation: 'Batuk yang disertai darah (hemoptisis) adalah red flag yang memerlukan evaluasi segera — bisa mengindikasikan TB paru, kanker paru, emboli paru, atau infeksi berat. Batuk kering biasa, batuk berdahak jernih, atau batuk yang membaik sendiri adalah kondisi yang lebih bisa diobservasi.',
          order_num: 1,
          pilihan: [
            { text: 'Batuk kering yang muncul saat udara dingin', is_correct: false, order_num: 1 },
            { text: 'Batuk berdahak berwarna putih jernih', is_correct: false, order_num: 2 },
            { text: 'Batuk yang disertai darah (hemoptisis)', is_correct: true, order_num: 3 },
            { text: 'Batuk yang membaik setelah minum air hangat', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Seseorang mengalami sesak napas mendadak setelah duduk lama dalam perjalanan pesawat. Kondisi apa yang paling perlu diwaspadai?',
          explanation: 'Duduk lama tanpa bergerak (seperti penerbangan panjang) meningkatkan risiko DVT (Deep Vein Thrombosis) — pembekuan darah di vena kaki. Jika gumpalan ini lepas dan masuk ke paru, terjadi emboli paru (Pulmonary Embolism/PE) yang ditandai sesak napas mendadak, nyeri dada, dan detak jantung cepat. Ini darurat medis yang mengancam jiwa.',
          order_num: 2,
          pilihan: [
            { text: 'Dehidrasi karena udara kering di pesawat', is_correct: false, order_num: 1 },
            { text: 'Emboli paru akibat deep vein thrombosis', is_correct: true, order_num: 2 },
            { text: 'Panik atau serangan kecemasan', is_correct: false, order_num: 3 },
            { text: 'Asma yang kambuh', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Apa perbedaan antara wheezing dan stridor?',
          explanation: 'Wheezing adalah suara mengi saat mengeluarkan napas (ekspirasi), tanda penyempitan saluran napas bawah (bronkus) — khas pada asma dan PPOK. Stridor adalah suara keras saat menarik napas (inspirasi), menandakan obstruksi saluran napas ATAS (laring/trakea) — lebih mengkhawatirkan karena bisa menyebabkan penyumbatan total.',
          order_num: 3,
          pilihan: [
            { text: 'Wheezing terjadi saat inspirasi, stridor saat ekspirasi', is_correct: false, order_num: 1 },
            { text: 'Keduanya sama, hanya berbeda nama di berbagai negara', is_correct: false, order_num: 2 },
            { text: 'Wheezing terjadi saat ekspirasi (masalah saluran bawah), stridor saat inspirasi (masalah saluran atas)', is_correct: true, order_num: 3 },
            { text: 'Wheezing hanya pada anak-anak, stridor hanya pada dewasa', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Pada anak, "barking cough" (batuk seperti gonggongan anjing) yang muncul tiba-tiba di malam hari paling sering disebabkan oleh apa?',
          explanation: 'Croup (laringotrakeobronkitis) adalah infeksi virus yang menyebabkan pembengkakan di sekitar pita suara dan trakea. Gejalanya khas: batuk seperti gonggongan anjing (barking cough), suara serak, dan stridor saat inspirasi. Sering muncul atau memburuk di malam hari. Paling sering disebabkan virus parainfluenza.',
          order_num: 4,
          pilihan: [
            { text: 'Pneumonia bakteri', is_correct: false, order_num: 1 },
            { text: 'Asma akut', is_correct: false, order_num: 2 },
            { text: 'Croup (laringotrakeobronkitis virus)', is_correct: true, order_num: 3 },
            { text: 'Batuk rejan (pertusis)', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Berapa saturasi oksigen (SpO2) yang dianggap normal pada orang dewasa sehat?',
          explanation: 'SpO2 normal pada orang dewasa sehat adalah 95–100%. Nilai 90–94% sudah dianggap hipoksemia ringan-sedang dan perlu perhatian. Di bawah 90% adalah hipoksemia berat yang memerlukan oksigen tambahan segera. Pulse oximeter bisa membantu memantau ini, tapi harus diinterpretasikan bersama gejala klinis.',
          order_num: 5,
          pilihan: [
            { text: '80–90%', is_correct: false, order_num: 1 },
            { text: '90–94%', is_correct: false, order_num: 2 },
            { text: '95–100%', is_correct: true, order_num: 3 },
            { text: 'Di atas 100% berarti sangat sehat', is_correct: false, order_num: 4 },
          ],
        },
      ],
    },
    {
      faseSlug: 'fase-2',
      topikSlug: 'gejala-pencernaan',
      soal: [
        {
          question: 'Muntah darah (hematemesis) atau feses berwarna hitam seperti aspal (melena) menandakan perdarahan di mana?',
          explanation: 'Hematemesis (muntah darah) dan melena (feses hitam berbau busuk seperti aspal) keduanya menandakan perdarahan saluran cerna ATAS — esofagus, lambung, atau duodenum. Darah dari lambung yang dicerna oleh asam lambung berubah warna menjadi hitam saat melewati usus. Ini adalah darurat medis yang memerlukan evaluasi segera.',
          order_num: 1,
          pilihan: [
            { text: 'Perdarahan saluran cerna bawah (usus besar/rektum)', is_correct: false, order_num: 1 },
            { text: 'Perdarahan saluran cerna atas (esofagus/lambung/duodenum)', is_correct: true, order_num: 2 },
            { text: 'Perdarahan kandung empedu', is_correct: false, order_num: 3 },
            { text: 'Perdarahan dari ginjal', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Diare yang berlangsung lebih dari 14 hari disebut apa, dan apa implikasinya?',
          explanation: 'Diare akut berlangsung < 14 hari, biasanya self-limiting. Diare persisten berlangsung 14–30 hari, dan diare kronik > 30 hari. Diare yang berlangsung > 14 hari perlu evaluasi medis karena bisa mengindikasikan infeksi parasit (Giardia, Cryptosporidium), penyakit inflamasi usus (IBD), atau kondisi malabsorpsi.',
          order_num: 2,
          pilihan: [
            { text: 'Diare akut berat, masih normal dan tidak perlu evaluasi', is_correct: false, order_num: 1 },
            { text: 'Diare persisten, perlu evaluasi medis untuk cari penyebab', is_correct: true, order_num: 2 },
            { text: 'Diare kronik, harus langsung operasi', is_correct: false, order_num: 3 },
            { text: 'Sindrom iritasi usus, tidak berbahaya', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Nyeri perut yang membaik setelah buang angin atau BAB paling sering mengarah ke kondisi apa?',
          explanation: 'Nyeri yang membaik setelah kentut atau BAB adalah ciri khas masalah fungsional atau struktural usus besar — seperti sindrom iritasi usus besar (IBS), konstipasi, atau gas berlebihan. Ini membedakannya dari nyeri yang bersumber dari organ lain (appendisitis, batu empedu, ginjal) yang tidak akan membaik dengan buang angin.',
          order_num: 3,
          pilihan: [
            { text: 'Appendisitis', is_correct: false, order_num: 1 },
            { text: 'Batu ginjal', is_correct: false, order_num: 2 },
            { text: 'Masalah usus besar (IBS, gas, konstipasi)', is_correct: true, order_num: 3 },
            { text: 'Tukak lambung', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Tanda dehidrasi berat pada orang dewasa meliputi kondisi apa?',
          explanation: 'Tanda dehidrasi berat: mulut sangat kering, tidak BAK > 8 jam (atau urin sangat gelap), pusing berat saat berdiri (hipotensi ortostatik), denyut jantung cepat, kulit yang dicubit lambat kembali normal (turgor kulit menurun), dan kebingungan. Dehidrasi berat memerlukan rehidrasi segera, mungkin lewat IV jika tidak bisa minum.',
          order_num: 4,
          pilihan: [
            { text: 'Sedikit lebih haus dari biasanya dan urin berwarna kuning', is_correct: false, order_num: 1 },
            { text: 'Tidak BAK > 8 jam, pusing hebat saat berdiri, mulut sangat kering', is_correct: true, order_num: 2 },
            { text: 'Mual tanpa muntah dan nafsu makan turun', is_correct: false, order_num: 3 },
            { text: 'Sakit perut ringan dan perut kembung', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Mual dan muntah yang muncul SEGERA setelah makan (dalam 30 menit) paling mengarah ke masalah apa?',
          explanation: 'Mual/muntah yang muncul sangat cepat setelah makan (< 1-2 jam) lebih mengarah ke masalah lambung atau keracunan makanan dengan toksin yang sudah terbentuk (seperti staph aureus toxin). Sedangkan mual/muntah yang muncul 6-12 jam setelah makan lebih mengarah ke infeksi usus. Mual kronik tanpa hubungan dengan makan mengarah ke kondisi lain.',
          order_num: 5,
          pilihan: [
            { text: 'Infeksi usus kecil yang memerlukan antibiotik', is_correct: false, order_num: 1 },
            { text: 'Masalah lambung atau keracunan makanan dengan toksin', is_correct: true, order_num: 2 },
            { text: 'Batu ginjal yang menekan saluran pencernaan', is_correct: false, order_num: 3 },
            { text: 'Migrain abdomen', is_correct: false, order_num: 4 },
          ],
        },
      ],
    },

    // ================================================================
    // FASE 3 — FARMAKOLOGI OTC
    // ================================================================
    {
      faseSlug: 'fase-3',
      topikSlug: 'obat-otc-dasar',
      soal: [
        {
          question: 'Mengapa ibuprofen harus diminum bersama makanan?',
          explanation: 'Ibuprofen termasuk NSAID yang menghambat produksi prostaglandin. Prostaglandin berperan dalam melindungi lapisan lambung. Dengan berkurangnya prostaglandin, lapisan lambung menjadi lebih rentan terhadap asam lambung. Makan bersama ibuprofen membantu melindungi lapisan lambung dan mengurangi risiko iritasi.',
          order_num: 1,
          pilihan: [
            { text: 'Agar diserap lebih cepat ke dalam darah', is_correct: false, order_num: 1 },
            { text: 'Untuk mengurangi risiko iritasi lambung', is_correct: true, order_num: 2 },
            { text: 'Agar rasanya tidak terlalu pahit', is_correct: false, order_num: 3 },
            { text: 'Karena tidak efektif jika diminum saat perut kosong', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Apa bahaya mengonsumsi paracetamol bersamaan dengan banyak obat flu kombinasi?',
          explanation: 'Banyak obat flu kombinasi sudah mengandung paracetamol. Jika menambahkan paracetamol terpisah, total dosis bisa melebihi batas aman (4000 mg/hari dewasa). Overdosis paracetamol menyebabkan kerusakan hati yang serius, bahkan tanpa gejala yang terasa di awal.',
          order_num: 2,
          pilihan: [
            { text: 'Interaksi keduanya akan menciptakan senyawa beracun baru', is_correct: false, order_num: 1 },
            { text: 'Tidak ada bahaya, keduanya bisa diminum bersamaan', is_correct: false, order_num: 2 },
            { text: 'Total dosis paracetamol bisa melebihi batas aman dan merusak hati', is_correct: true, order_num: 3 },
            { text: 'Efek obat flu akan hilang karena paracetamol menghambatnya', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Untuk dehidrasi akibat diare pada anak, mana yang paling tepat?',
          explanation: 'ORS (Oral Rehydration Solution/oralit) adalah standar emas penanganan dehidrasi akibat diare. Formulanya dirancang khusus dengan komposisi elektrolit dan glukosa yang optimal untuk penyerapan. Minuman olahraga tidak ideal untuk anak diare karena konsentrasi elektrolit berbeda.',
          order_num: 3,
          pilihan: [
            { text: 'Berikan antibiotik agar infeksinya cepat sembuh', is_correct: false, order_num: 1 },
            { text: 'Berikan oralit sesuai aturan pakai', is_correct: true, order_num: 2 },
            { text: 'Berikan minuman olahraga seperti Pocari karena mengandung elektrolit', is_correct: false, order_num: 3 },
            { text: 'Puasakan anak agar saluran cerna beristirahat', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Apa perbedaan utama antara paracetamol dan ibuprofen dalam hal mekanisme kerja?',
          explanation: 'Paracetamol bekerja di sistem saraf pusat untuk mengurangi persepsi nyeri dan menurunkan demam, dengan sedikit efek anti-inflamasi. Ibuprofen adalah NSAID yang bekerja di perifer dengan menghambat enzim COX-1 dan COX-2, sehingga punya efek analgesik, antipiretik, DAN anti-inflamasi. Untuk nyeri yang disertai inflamasi (seperti nyeri sendi atau terkilir), ibuprofen lebih efektif.',
          order_num: 4,
          pilihan: [
            { text: 'Paracetamol lebih kuat dari ibuprofen untuk semua jenis nyeri', is_correct: false, order_num: 1 },
            { text: 'Keduanya bekerja dengan cara yang persis sama', is_correct: false, order_num: 2 },
            { text: 'Paracetamol bekerja di otak; ibuprofen juga punya efek anti-inflamasi di perifer', is_correct: true, order_num: 3 },
            { text: 'Ibuprofen aman untuk lambung, paracetamol tidak', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Antasida bekerja dengan cara apa untuk meredakan maag?',
          explanation: 'Antasida (misalnya yang mengandung aluminium hidroksida, magnesium hidroksida, atau kalsium karbonat) bekerja dengan cara menetralisir asam lambung secara langsung — bukan menghambat produksinya. Ini memberikan efek cepat tapi tidak tahan lama. Berbeda dengan PPI (omeprazole) yang menghambat produksi asam.',
          order_num: 5,
          pilihan: [
            { text: 'Menghambat produksi asam lambung oleh sel parietal', is_correct: false, order_num: 1 },
            { text: 'Menetralisir asam lambung yang sudah ada secara kimia', is_correct: true, order_num: 2 },
            { text: 'Membunuh bakteri H. pylori penyebab maag', is_correct: false, order_num: 3 },
            { text: 'Melapisi dinding lambung dengan lapisan pelindung permanen', is_correct: false, order_num: 4 },
          ],
        },
      ],
    },
    {
      faseSlug: 'fase-3',
      topikSlug: 'dosis-dan-aturan-pakai',
      soal: [
        {
          question: 'Berapa dosis maksimal paracetamol untuk dewasa dalam 24 jam?',
          explanation: 'Dosis maksimal paracetamol dewasa adalah 4000 mg (4 gram) per 24 jam, dengan interval minimal 4-6 jam antar dosis. Namun, untuk keamanan jangka panjang dan pada orang dengan masalah hati atau peminum alkohol, batas 2000-3000 mg/hari lebih disarankan. Jangan pernah melebihi batas ini karena risiko hepatotoksisitas.',
          order_num: 1,
          pilihan: [
            { text: '2000 mg (2 gram)', is_correct: false, order_num: 1 },
            { text: '4000 mg (4 gram)', is_correct: true, order_num: 2 },
            { text: '6000 mg (6 gram)', is_correct: false, order_num: 3 },
            { text: '8000 mg (8 gram)', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Mengapa interval antar dosis obat itu penting, bukan hanya total dosis harian?',
          explanation: 'Interval antar dosis penting karena obat butuh waktu untuk diproses dan dieliminasi oleh tubuh. Minum dosis terlalu sering bisa menyebabkan akumulasi obat yang melebihi kadar aman — bahkan jika total harian tidak melampaui batas. Interval juga memastikan tubuh tidak terus-menerus terpapar kadar tinggi obat yang bisa merusak organ.',
          order_num: 2,
          pilihan: [
            { text: 'Interval hanya soal preferensi; yang penting total hariannya tidak lebih', is_correct: false, order_num: 1 },
            { text: 'Obat butuh waktu dieliminasi; interval mencegah akumulasi yang berbahaya', is_correct: true, order_num: 2 },
            { text: 'Interval diperlukan agar efek obat terasa lebih kuat', is_correct: false, order_num: 3 },
            { text: 'Interval hanya relevan untuk antibiotik, bukan obat OTC', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Cara menghitung dosis paracetamol untuk anak adalah berdasarkan apa?',
          explanation: 'Dosis paracetamol anak dihitung berdasarkan berat badan: 10-15 mg per kilogram berat badan per dosis, maksimal 4 kali sehari. Misalnya anak 20 kg mendapat 200-300 mg per dosis. Menggunakan dosis dewasa pada anak sangat berbahaya karena dosisnya bisa melebihi kapasitas hati anak.',
          order_num: 3,
          pilihan: [
            { text: 'Usia anak dalam tahun', is_correct: false, order_num: 1 },
            { text: 'Berat badan anak (10-15 mg/kg/dosis)', is_correct: true, order_num: 2 },
            { text: 'Setengah dosis dewasa untuk semua anak', is_correct: false, order_num: 3 },
            { text: 'Tinggi badan anak', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Apa yang terjadi jika antibiotik dihentikan di tengah jalan karena sudah merasa sembuh?',
          explanation: 'Menghentikan antibiotik sebelum selesai adalah kesalahan serius. Bakteri yang lebih kuat dan resisten biasanya yang bertahan hingga akhir. Jika pengobatan dihentikan terlalu awal, bakteri resisten ini berkesempatan berkembang biak dan menyebabkan infeksi kambuh yang lebih sulit diobati. Selalu habiskan antibiotik sesuai resep dokter.',
          order_num: 4,
          pilihan: [
            { text: 'Tidak masalah, yang penting gejala sudah hilang', is_correct: false, order_num: 1 },
            { text: 'Lebih baik karena mengurangi paparan obat ke tubuh', is_correct: false, order_num: 2 },
            { text: 'Bakteri resisten bisa bertahan dan menyebabkan infeksi kambuh yang lebih berat', is_correct: true, order_num: 3 },
            { text: 'Sistem imun akan menyelesaikan sisa pekerjaan antibiotik', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Obat "aturan 3 kali sehari" idealnya diminum pada jam berapa?',
          explanation: '"3 kali sehari" dalam konteks medis idealnya berarti setiap 8 jam — misalnya jam 06.00, 14.00, dan 22.00 — untuk mempertahankan kadar obat yang konsisten dalam darah. Bukan berarti boleh diminum kapan saja asal 3 kali (seperti jam 07.00, 08.00, dan 09.00). Interval yang tidak konsisten bisa menyebabkan kadar obat naik-turun tidak terkontrol.',
          order_num: 5,
          pilihan: [
            { text: 'Kapan saja yang nyaman, yang penting 3 kali dalam sehari', is_correct: false, order_num: 1 },
            { text: 'Saat makan pagi, siang, dan malam saja', is_correct: false, order_num: 2 },
            { text: 'Setiap 8 jam untuk menjaga kadar obat yang konsisten', is_correct: true, order_num: 3 },
            { text: 'Hanya saat gejala terasa, bukan berdasarkan jadwal', is_correct: false, order_num: 4 },
          ],
        },
      ],
    },
    {
      faseSlug: 'fase-3',
      topikSlug: 'kontraindikasi',
      soal: [
        {
          question: 'Mengapa ibuprofen TIDAK dianjurkan untuk pasien dengan penyakit ginjal kronis?',
          explanation: 'Ibuprofen (NSAID) menghambat prostaglandin yang berperan dalam mempertahankan aliran darah ke ginjal. Pada orang dengan ginjal normal, ini tidak masalah besar. Tapi pada pasien ginjal kronis yang sudah bergantung pada prostaglandin untuk perfusi ginjal, ibuprofen bisa memperburuk fungsi ginjal secara signifikan, bahkan memicu gagal ginjal akut.',
          order_num: 1,
          pilihan: [
            { text: 'Karena ibuprofen dikeluarkan melalui keringat, bukan ginjal', is_correct: false, order_num: 1 },
            { text: 'Karena ibuprofen menghambat prostaglandin yang penting untuk perfusi ginjal', is_correct: true, order_num: 2 },
            { text: 'Karena pasien ginjal kronis alergi terhadap semua NSAID', is_correct: false, order_num: 3 },
            { text: 'Karena ibuprofen membuat ginjal bekerja terlalu keras', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Interaksi obat paling berbahaya yang bisa terjadi antara aspirin dan warfarin adalah apa?',
          explanation: 'Aspirin menghambat agregasi trombosit dan juga memiliki efek antikoagulan. Warfarin adalah antikoagulan yang mencegah pembekuan darah. Kombinasi keduanya secara drastis meningkatkan risiko perdarahan serius — perdarahan otak, perdarahan saluran cerna, dan lainnya. Pasien yang minum warfarin tidak boleh sembarangan mengonsumsi aspirin tanpa pengawasan dokter.',
          order_num: 2,
          pilihan: [
            { text: 'Warfarin membuat aspirin tidak efektif', is_correct: false, order_num: 1 },
            { text: 'Kombinasi keduanya meningkatkan risiko perdarahan serius', is_correct: true, order_num: 2 },
            { text: 'Aspirin mempercepat pembuangan warfarin dari tubuh', is_correct: false, order_num: 3 },
            { text: 'Tidak ada interaksi signifikan antara keduanya', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Mengapa ibuprofen dikontraindikasikan pada trimester ketiga kehamilan?',
          explanation: 'Pada trimester ketiga, ibuprofen (NSAID) bisa menyebabkan penutupan prematur duktus arteriosus — pembuluh darah penting pada jantung janin. Ini bisa mengakibatkan hipertensi pulmonal pada janin. Selain itu, NSAID juga bisa menghambat persalinan dan menyebabkan oligohidramnion (cairan ketuban berkurang).',
          order_num: 3,
          pilihan: [
            { text: 'Karena ibuprofen menyebabkan mual berlebihan pada ibu', is_correct: false, order_num: 1 },
            { text: 'Karena ibuprofen bisa menyebabkan penutupan prematur duktus arteriosus janin', is_correct: true, order_num: 2 },
            { text: 'Karena dosis ibuprofen terlalu tinggi untuk tubuh ibu hamil', is_correct: false, order_num: 3 },
            { text: 'Karena ibuprofen mengganggu pertumbuhan tulang janin', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Apa yang dimaksud dengan "kontraindikasi absolut"?',
          explanation: 'Kontraindikasi absolut berarti kondisi di mana penggunaan obat/prosedur tersebut TIDAK BOLEH dilakukan dalam kondisi apapun karena risikonya jauh melebihi manfaatnya dan bisa mengancam jiwa. Berbeda dengan kontraindikasi relatif yang berarti perlu berhati-hati dan mempertimbangkan risiko-manfaat, tapi masih mungkin dilakukan dalam kondisi tertentu.',
          order_num: 4,
          pilihan: [
            { text: 'Obat yang hanya boleh digunakan dengan resep dokter', is_correct: false, order_num: 1 },
            { text: 'Kondisi di mana obat tidak boleh digunakan sama sekali karena risiko mengancam jiwa', is_correct: true, order_num: 2 },
            { text: 'Obat yang efeknya berlawanan dengan yang diharapkan', is_correct: false, order_num: 3 },
            { text: 'Dosis yang melebihi batas aman', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Pasien dengan riwayat alergi paracetamol sebaiknya menggunakan alternatif apa untuk nyeri/demam ringan?',
          explanation: 'Alergi paracetamol memang jarang tapi bisa terjadi. Alternatif yang bisa digunakan adalah ibuprofen atau aspirin (untuk dewasa) — keduanya dari kelas NSAID yang mekanismenya berbeda dari paracetamol. Namun harus dipastikan tidak ada kontraindikasi lain (masalah lambung, ginjal, kehamilan). Selalu konsultasikan dengan apoteker atau dokter.',
          order_num: 5,
          pilihan: [
            { text: 'Tidak ada alternatif; harus tetap minum paracetamol dengan dosis kecil', is_correct: false, order_num: 1 },
            { text: 'Ibuprofen atau aspirin (dari kelas NSAID yang berbeda mekanismenya)', is_correct: true, order_num: 2 },
            { text: 'Antibiotik sebagai pengganti', is_correct: false, order_num: 3 },
            { text: 'Antasida sebagai pengganti antipiretik', is_correct: false, order_num: 4 },
          ],
        },
      ],
    },

    // ================================================================
    // FASE 4 — TRIAGE FRAMEWORK
    // ================================================================
    {
      faseSlug: 'fase-4',
      topikSlug: 'traffic-light-system',
      soal: [
        {
          question: 'Seseorang dewasa sehat mengalami flu ringan dengan demam 38.2°C selama 1 hari, masih bisa minum dan makan. Kategori triage mana yang tepat?',
          explanation: 'Flu ringan pada orang dewasa sehat dengan demam ringan dan masih bisa minum adalah kondisi hijau — bisa dikelola sendiri di rumah. Tidak ada red flags dan tidak ada komorbiditas yang membuat lebih berisiko.',
          order_num: 1,
          pilihan: [
            { text: 'Merah — segera ke IGD', is_correct: false, order_num: 1 },
            { text: 'Kuning — segera konsultasi dokter hari ini', is_correct: false, order_num: 2 },
            { text: 'Hijau — tangani sendiri di rumah dengan observasi', is_correct: true, order_num: 3 },
            { text: 'Tidak ada kategori yang tepat, semua demam harus ke dokter', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Kapan kondisi kuning harus di-upgrade menjadi merah dan memerlukan tindakan segera?',
          explanation: 'Kondisi kuning berarti perlu pengawasan ketat dan siap bergerak ke IGD jika memburuk. Upgrade ke merah terjadi jika muncul red flags baru (sesak napas, gangguan kesadaran, tanda sepsis), gejala memburuk secara signifikan dalam waktu singkat, atau kondisi yang sebelumnya stabil tiba-tiba berubah drastis.',
          order_num: 2,
          pilihan: [
            { text: 'Jika demam tidak turun dalam 2 jam setelah minum paracetamol', is_correct: false, order_num: 1 },
            { text: 'Jika muncul red flags baru atau kondisi memburuk cepat', is_correct: true, order_num: 2 },
            { text: 'Jika sudah lebih dari 12 jam sejak gejala muncul', is_correct: false, order_num: 3 },
            { text: 'Jika pasien merasa sangat cemas', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Faktor mana yang paling bisa mengubah kondisi yang tampaknya "hijau" menjadi lebih serius?',
          explanation: 'Kondisi yang tampak ringan bisa menjadi lebih serius pada kelompok immunocompromised (pasien HIV, sedang kemoterapi, konsumsi steroid jangka panjang). Sistem imun mereka tidak bisa memberikan respons normal sehingga infeksi yang biasanya ringan bisa berkembang menjadi berat.',
          order_num: 3,
          pilihan: [
            { text: 'Pasien memiliki pekerjaan di dalam ruangan', is_correct: false, order_num: 1 },
            { text: 'Pasien sedang dalam kondisi immunocompromised (kemoterapi, HIV, steroid)', is_correct: true, order_num: 2 },
            { text: 'Gejala muncul pada hari kerja bukan akhir pekan', is_correct: false, order_num: 3 },
            { text: 'Pasien tinggal sendirian', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Pada sistem traffic light triage, kondisi "kuning" berarti apa?',
          explanation: 'Kuning berarti "waspada dan monitor ketat" — kondisi yang tidak darurat tapi perlu perhatian dan sebaiknya dikonsultasikan ke dokter dalam waktu dekat (hari ini atau besok). Pasien perlu dimonitor untuk tanda-tanda perkembangan ke merah. Contoh: demam > 39°C pada dewasa sehat tanpa red flags, atau diare yang sudah 3+ hari.',
          order_num: 4,
          pilihan: [
            { text: 'Darurat, segera ke IGD tanpa menunggu', is_correct: false, order_num: 1 },
            { text: 'Santai, tidak perlu khawatir sama sekali', is_correct: false, order_num: 2 },
            { text: 'Waspada dan monitor; konsultasi dokter dalam waktu dekat', is_correct: true, order_num: 3 },
            { text: 'Kondisi tidak jelas, tidak bisa dikategorikan', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Mengapa penting untuk tidak langsung ke merah setiap mengalami gejala apapun?',
          explanation: 'Over-triage (terlalu sering ke IGD untuk kondisi yang tidak darurat) menyebabkan IGD penuh dengan kasus non-darurat, menghambat penanganan kasus yang benar-benar darurat. Selain itu, paparan ke lingkungan IGD meningkatkan risiko infeksi nosokomial dan menambah beban biaya. Sistem triage yang tepat memastikan sumber daya medis digunakan secara efisien.',
          order_num: 5,
          pilihan: [
            { text: 'Karena biaya IGD mahal', is_correct: false, order_num: 1 },
            { text: 'Karena IGD hanya untuk kecelakaan, bukan penyakit', is_correct: false, order_num: 2 },
            { text: 'Agar sumber daya IGD tersedia untuk yang benar-benar darurat dan mengurangi risiko infeksi nosokomial', is_correct: true, order_num: 3 },
            { text: 'Karena dokter IGD tidak ahli menangani penyakit ringan', is_correct: false, order_num: 4 },
          ],
        },
      ],
    },
    {
      faseSlug: 'fase-4',
      topikSlug: 'decision-tree-demam',
      soal: [
        {
          question: 'Dewasa dengan demam 38.5°C selama 2 hari, masih bisa makan-minum, tidak ada red flags, dan tidak punya penyakit kronis. Apa langkah pertama yang tepat?',
          explanation: 'Demam 38.5°C pada dewasa sehat tanpa red flags dan masih bisa minum adalah kondisi hijau-kuning. Langkah pertama adalah manajemen suportif di rumah: istirahat cukup, banyak minum, paracetamol sesuai dosis. Jika tidak membaik dalam 3 hari atau muncul red flags, baru evaluasi medis diperlukan.',
          order_num: 1,
          pilihan: [
            { text: 'Langsung ke IGD karena demam lebih dari 1 hari', is_correct: false, order_num: 1 },
            { text: 'Minum antibiotik yang ada di rumah', is_correct: false, order_num: 2 },
            { text: 'Istirahat, perbanyak minum, paracetamol sesuai dosis, observasi', is_correct: true, order_num: 3 },
            { text: 'Puasa agar tubuh fokus melawan infeksi', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Demam pada dewasa yang disertai ruam kulit kemerahan dan bintik-bintik muncul mendadak mengarah ke kondisi apa yang perlu diwaspadai?',
          explanation: 'Demam + ruam petekie (bintik merah kecil yang tidak hilang saat ditekan) atau ruam purpura adalah red flag untuk meningkokemia (infeksi Neisseria meningitidis di darah) — darurat medis yang bisa fatal dalam jam-jam pertama. Demam + ruam umum lainnya bisa mengarah ke dengue, campak, atau reaksi alergi — semuanya perlu evaluasi.',
          order_num: 2,
          pilihan: [
            { text: 'Pasti hanya alergi, cukup minum antihistamin', is_correct: false, order_num: 1 },
            { text: 'Demam + ruam, terutama petekie/purpura, harus segera dievaluasi — bisa mengarah ke kondisi serius', is_correct: true, order_num: 2 },
            { text: 'Ruam hanya masalah kulit, tidak berhubungan dengan demam', is_correct: false, order_num: 3 },
            { text: 'Cukup kompres dan tunggu ruam hilang sendiri', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Demam yang sudah berlangsung > 7 hari pada dewasa tanpa diagnosis yang jelas disebut apa dan apa implikasinya?',
          explanation: 'Fever of Unknown Origin (FUO) atau demam yang tidak diketahui penyebabnya setelah evaluasi awal adalah kondisi yang memerlukan investigasi lebih lanjut. Bisa disebabkan infeksi tersembunyi (misalnya endokarditis, abses dalam), keganasan (limfoma), atau penyakit autoimun. Tidak bisa ditangani dengan hanya paracetamol — perlu workup diagnostik.',
          order_num: 3,
          pilihan: [
            { text: 'Demam biasa yang lama sembuhnya, cukup istirahat lebih lama', is_correct: false, order_num: 1 },
            { text: 'Fever of Unknown Origin — perlu evaluasi medis mendalam untuk cari penyebab', is_correct: true, order_num: 2 },
            { text: 'Pasti infeksi virus kronis, perlu antivirus kuat', is_correct: false, order_num: 3 },
            { text: 'Tanda sistem imun sedang bekerja sangat keras, normal', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Manakah yang merupakan tanda bahwa demam sudah memerlukan penurunan aktif dengan antipiretik?',
          explanation: 'Antipiretik (paracetamol/ibuprofen) dipertimbangkan saat demam menyebabkan ketidaknyamanan signifikan, demam sangat tinggi (> 39-39.5°C), pasien tidak bisa minum akibat demam, atau ada risiko kejang demam. Demam ringan-sedang pada orang yang masih nyaman dan bisa minum tidak selalu perlu diobati dengan antipiretik.',
          order_num: 4,
          pilihan: [
            { text: 'Segera saat suhu mencapai 37.5°C', is_correct: false, order_num: 1 },
            { text: 'Saat demam menyebabkan ketidaknyamanan signifikan atau suhu > 39°C', is_correct: true, order_num: 2 },
            { text: 'Hanya jika dokter yang memerintahkan', is_correct: false, order_num: 3 },
            { text: 'Tidak pernah, demam harus dibiarkan turun sendiri', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Seseorang dengan diabetes dan demam 38.8°C — mengapa kondisi ini lebih mengkhawatirkan dibanding orang sehat dengan demam yang sama?',
          explanation: 'Diabetes memengaruhi respons imun dan kemampuan tubuh melawan infeksi. Kadar gula darah tinggi mengganggu fungsi neutrofil (sel imun utama). Demam juga bisa memperburuk kontrol gula darah (meningkatkan resistensi insulin). Penyembuhan luka lebih lambat dan infeksi kecil bisa berkembang menjadi sepsis lebih cepat. Diabetisi butuh threshold lebih rendah untuk mencari bantuan medis.',
          order_num: 5,
          pilihan: [
            { text: 'Tidak ada bedanya, diabetes tidak memengaruhi demam', is_correct: false, order_num: 1 },
            { text: 'Diabetes mengganggu respons imun dan kontrol gula, membuat infeksi lebih berisiko', is_correct: true, order_num: 2 },
            { text: 'Diabetisi lebih tahan terhadap infeksi karena kadar gula tinggi', is_correct: false, order_num: 3 },
            { text: 'Hanya berbeda dari sisi kebutuhan antipiretik yang lebih banyak', is_correct: false, order_num: 4 },
          ],
        },
      ],
    },
    {
      faseSlug: 'fase-4',
      topikSlug: 'decision-tree-anak',
      soal: [
        {
          question: 'Mengapa penilaian gejala pada anak berbeda dari orang dewasa?',
          explanation: 'Anak-anak, terutama bayi dan balita, tidak bisa menggambarkan gejala mereka secara verbal. Mereka juga memiliki fisiologi yang berbeda — ambang batas normal untuk suhu, denyut jantung, dan laju napas berbeda berdasarkan usia. Selain itu, kondisi yang ringan pada dewasa bisa berkembang lebih cepat menjadi serius pada anak karena cadangan fisiologis yang lebih kecil.',
          order_num: 1,
          pilihan: [
            { text: 'Karena anak-anak selalu lebih sehat dari orang dewasa', is_correct: false, order_num: 1 },
            { text: 'Karena anak tidak bisa menggambarkan gejala, fisiologi berbeda, dan kondisi bisa memburuk lebih cepat', is_correct: true, order_num: 2 },
            { text: 'Karena anak-anak tidak perlu ke dokter, imun mereka lebih kuat', is_correct: false, order_num: 3 },
            { text: 'Hanya karena orang tua lebih cemas', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Tanda bahaya (red flag) apa pada anak di bawah 5 tahun yang memerlukan evaluasi IGD segera?',
          explanation: 'Red flags pada anak di bawah 5 tahun: tidak mau minum/makan sama sekali, tampak sangat lemas dan tidak responsif, merintih terus-menerus, napas cepat atau sesak, fontanel (ubun-ubun) cembung pada bayi, atau tidak BAK dalam 8+ jam. Tanda-tanda ini menunjukkan kondisi yang memerlukan penanganan segera.',
          order_num: 2,
          pilihan: [
            { text: 'Demam 38.5°C pada anak 3 tahun yang masih aktif bermain', is_correct: false, order_num: 1 },
            { text: 'Anak tampak sangat lemas, tidak mau minum sama sekali, dan tidak BAK > 8 jam', is_correct: true, order_num: 2 },
            { text: 'Anak rewel dan menangis tapi masih bisa ditenangkan', is_correct: false, order_num: 3 },
            { text: 'Batuk ringan tanpa demam pada anak 4 tahun', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Seorang bayi 10 bulan mengalami demam dan menolak minum susu sama sekali. Apa yang perlu dikhawatirkan?',
          explanation: 'Bayi yang menolak minum adalah tanda serius. Bayi dan anak kecil memiliki cadangan cairan yang sangat terbatas — dehidrasi bisa terjadi sangat cepat (dalam hitungan jam). Selain itu, penolakan makan/minum bisa menjadi tanda nyeri, kelemahan ekstrem, atau kondisi serius lainnya. Bayi < 1 tahun yang menolak minum perlu evaluasi medis segera.',
          order_num: 3,
          pilihan: [
            { text: 'Normal, anak yang demam memang sering tidak nafsu makan', is_correct: false, order_num: 1 },
            { text: 'Risiko dehidrasi cepat — bayi < 1 tahun yang menolak minum perlu evaluasi segera', is_correct: true, order_num: 2 },
            { text: 'Coba paksa minum, jika tidak mau baru ke dokter besok', is_correct: false, order_num: 3 },
            { text: 'Tunggu sampai lapar, pasti mau minum sendiri', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Denyut napas normal pada bayi berusia 1-12 bulan adalah berapa kali per menit?',
          explanation: 'Laju napas normal bervariasi berdasarkan usia: bayi 0-2 bulan: 30-60x/menit, bayi 2-12 bulan: 25-40x/menit, anak 1-5 tahun: 20-30x/menit, anak 6-12 tahun: 15-25x/menit, dewasa: 12-20x/menit. Napas yang lebih cepat dari batas atas normal (takipnea) bisa menandakan infeksi saluran napas, demam, atau kondisi serius lainnya.',
          order_num: 4,
          pilihan: [
            { text: '12–20 kali per menit (sama seperti dewasa)', is_correct: false, order_num: 1 },
            { text: '25–40 kali per menit', is_correct: true, order_num: 2 },
            { text: '60–80 kali per menit', is_correct: false, order_num: 3 },
            { text: '10–15 kali per menit', is_correct: false, order_num: 4 },
          ],
        },
        {
          question: 'Orang tua mana yang mengambil keputusan paling tepat dalam situasi berikut?',
          explanation: 'Anak 4 tahun dengan demam 39°C yang masih aktif bermain, minum dengan baik, dan tidak ada tanda bahaya adalah kondisi yang bisa dikelola di rumah dengan paracetamol dan observasi. Ini berbeda dari keputusan panik langsung ke IGD atau sebaliknya mengabaikan tanda bahaya nyata. Ketenangan dan kemampuan mengenali red flags adalah kunci.',
          order_num: 5,
          pilihan: [
            { text: 'Langsung ke IGD untuk setiap demam di atas 38°C pada anak', is_correct: false, order_num: 1 },
            { text: 'Beri paracetamol dan observasi anak 4 tahun dengan demam 39°C yang masih aktif dan mau minum', is_correct: true, order_num: 2 },
            { text: 'Beri antibiotik yang ada di rumah agar anak cepat sembuh', is_correct: false, order_num: 3 },
            { text: 'Tunggu sampai demam turun sendiri tanpa tindakan apapun', is_correct: false, order_num: 4 },
          ],
        },
      ],
    },
  ]

  for (const quiz of quizData) {
    const topikId = await getTopikId(supabase, quiz.faseSlug, quiz.topikSlug)

    // Delete existing soal for this topik first (cascade deletes pilihan too)
    const { error: deleteError } = await supabase
      .from('quiz_soal')
      .delete()
      .eq('topik_id', topikId)
    if (deleteError) throw deleteError

    for (const soal of quiz.soal) {
      const { data: soalData, error: soalError } = await supabase
        .from('quiz_soal')
        .insert({
          topik_id: topikId,
          question: soal.question,
          explanation: soal.explanation,
          order_num: soal.order_num,
        })
        .select('id')
        .single()

      if (soalError) throw soalError

      const pilihanInserts = soal.pilihan.map((p) => ({
        soal_id: soalData.id,
        text: p.text,
        is_correct: p.is_correct,
        order_num: p.order_num,
      }))

      const { error: pilihanError } = await supabase
        .from('quiz_pilihan')
        .insert(pilihanInserts)

      if (pilihanError) throw pilihanError
    }
  }

  console.log('✅ Quiz seeded')
}
