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

export async function seedMateri(supabase: SupabaseClient) {
  const materiData = [
    {
      faseSlug: 'fase-1',
      topikSlug: 'anatomi-fungsional',
      content: `## Kenapa Perlu Tahu Anatomi?

Kamu tidak perlu hafal 206 tulang atau nama-nama latin yang panjang. Yang perlu kamu tahu adalah **peta fungsional**: organ apa ada di mana, dan apa yang terjadi kalau organ itu bermasalah.

Tanpa peta ini, saat perut sakit kamu hanya tahu "perut sakit". Dengan peta ini, kamu bisa mulai bertanya: sakit di bagian mana? Apa yang ada di sana? Gejala lain apa yang menyertainya?

## Zona Tubuh dan Isinya

### Kepala & Leher
Di area ini ada **otak** (pusat kendali segalanya), **sinus** (rongga udara yang sering meradang saat flu), **tenggorokan dan laring** (saluran napas dan suara), serta **kelenjar getah bening** yang sering teraba membesar saat infeksi.

Nyeri kepala bisa berasal dari tegangan otot, tekanan sinus, dehidrasi, atau dalam kasus serius — tekanan intrakranial. Leher kaku + demam tinggi adalah kombinasi yang harus membuat kamu langsung ke IGD.

### Dada
Di dalam rongga dada ada **paru-paru** (pertukaran gas), **jantung** (pompa darah), **esofagus** (pipa makanan), dan **aorta** (pembuluh darah terbesar).

Nyeri dada adalah salah satu gejala yang paling sulit dibedakan: bisa dari otot, asam lambung, paru-paru, atau jantung. Konteksnya sangat penting.

### Perut Atas
**Lambung** ada di tengah atas — nyeri terbakar di area ini sering terkait asam lambung. **Hati** ada di kanan atas, **kantung empedu** tepat di bawahnya. Nyeri tajam di kanan atas setelah makan berlemak? Pikirkan kantung empedu. **Pankreas** ada di belakang lambung — nyeri pankreatitis sering tembus ke punggung.

### Perut Bawah
**Usus buntu** ada di kanan bawah — nyeri yang bermula di pusat lalu pindah ke kanan bawah dan makin hebat adalah tanda klasik appendisitis. **Usus besar** melingkar di seluruh perut. **Kandung kemih** ada di bawah pusar.

### Pinggang & Punggung
**Ginjal** ada di punggung belakang, kanan dan kiri. Nyeri ginjal biasanya terasa di sudut costovertebral — ketuk sudut antara tulang rusuk terakhir dan tulang belakang, kalau sakit, pikirkan masalah ginjal.

## Prinsip Lokasi Nyeri

> **Referred pain**: Nyeri tidak selalu muncul di lokasi sumbernya. Serangan jantung bisa terasa di lengan kiri. Batu ginjal bisa terasa di selangkangan. Iritasi diafragma bisa menyebabkan nyeri bahu.

Ini adalah kenapa dokter tidak hanya mengandalkan lokasi nyeri — mereka menggali lebih dalam.

## Yang Perlu Kamu Ingat

- **Kanan atas perut**: hati, kantung empedu
- **Kiri atas perut**: lambung, limpa
- **Kanan bawah perut**: usus buntu
- **Kiri bawah perut**: usus besar sigmoid
- **Punggung bawah kanan/kiri**: ginjal
- **Dada tengah/kiri**: jantung, esofagus
- **Dada kanan/kiri**: paru-paru

Dengan peta ini di kepala, kamu sudah selangkah lebih dekat untuk bisa membaca tubuhmu sendiri.`,
    },
    {
      faseSlug: 'fase-1',
      topikSlug: 'sistem-imun',
      content: `## Sistem Imun: Pasukan Pertahanan Tubuh

Setiap detik, tubuhmu menghadapi jutaan patogen — bakteri, virus, jamur, parasit. Sebagian besar dari kita tidak sadar karena sistem imun bekerja diam-diam, efisien, dan keras.

## Dua Lapis Pertahanan

### 1. Imunitas Bawaan (Innate Immunity)
Ini adalah respons pertama — cepat, tidak spesifik, dan tidak memiliki "memori". Termasuk:

- **Kulit dan mukosa**: penghalang fisik pertama
- **Makrofag**: sel yang langsung "makan" penyerang
- **Sel NK (Natural Killer)**: membunuh sel yang terinfeksi virus
- **Komplemen**: protein yang meledakkan bakteri

Respons ini memicu **inflamasi** — kemerahan, bengkak, hangat, nyeri. Ini bukan tanda penyakit, ini tanda pertahanan aktif.

### 2. Imunitas Adaptif (Adaptive Immunity)
Respons kedua, lebih lambat (3–7 hari), tapi sangat spesifik dan punya memori. Melibatkan:

- **Sel B**: memproduksi antibodi
- **Sel T helper**: mengkoordinasi respons
- **Sel T sitotoksik**: membunuh sel yang terinfeksi
- **Sel memori**: dasar vaksinasi

## Inflamasi: Kawan dan Lawan

**Inflamasi akut** adalah respons sehat — membantu membersihkan patogen dan memperbaiki jaringan. Tanda-tandanya: *rubor* (merah), *tumor* (bengkak), *calor* (panas), *dolor* (nyeri), dan *functio laesa* (gangguan fungsi).

**Inflamasi kronis** adalah masalah — berlangsung berbulan-bulan atau bertahun-tahun dan merusak jaringan sendiri. Ini yang terjadi pada kondisi seperti artritis, penyakit jantung, dan banyak kondisi autoimun.

> **Demam adalah alat, bukan musuh.** Suhu tinggi menghambat replikasi virus dan mengaktifkan sel imun. Tidak semua demam perlu langsung diturunkan.

## Faktor yang Melemahkan Imun

- Kurang tidur (di bawah 6 jam)
- Stres kronis (kortisol tinggi menekan imun)
- Kekurangan nutrisi (vitamin D, zinc, vitamin C)
- Gula berlebih
- Alkohol

## Yang Perlu Dipahami untuk Triage

Ketika kamu sakit, pertanyaan kuncinya adalah: **apakah ini respons imun yang sedang bekerja normal, atau ada sesuatu yang sistem imun tidak bisa tangani sendiri?**

Demam 38°C dengan flu biasa = sistem imun bekerja normal.
Demam 40°C yang tidak turun dengan obat = mungkin perlu bantuan.`,
    },
    {
      faseSlug: 'fase-1',
      topikSlug: 'virus-vs-bakteri',
      content: `## Perbedaan Fundamental yang Harus Kamu Tahu

Ini mungkin topik terpenting dalam keseluruhan kurikulum ini. Karena satu kesalahan paling umum dalam self-medication adalah **minum antibiotik untuk infeksi virus**.

## Virus vs Bakteri: Siapa Mereka?

| | Virus | Bakteri |
|---|---|---|
| Ukuran | Sangat kecil, perlu mikroskop elektron | Lebih besar, terlihat dengan mikroskop cahaya |
| Cara hidup | Hanya bisa hidup di dalam sel hidup | Bisa hidup mandiri |
| Reproduksi | Membajak sel inang | Membelah diri |
| Respons antibiotik | **Tidak** mempan | Ya, jika tepat sasaran |

## Kenali Gejalanya

### Infeksi Virus (biasanya):
- Onset bertahap (1–2 hari mulai terasa)
- Gejala difus: sakit seluruh badan, lemas, demam
- Ingus jernih atau bening (awal)
- Batuk kering
- Tidak ada nanah
- Membaik sendiri dalam 3–7 hari

### Infeksi Bakteri (biasanya):
- Onset bisa cepat atau bertahap
- Sering lebih terlokalisasi (tenggorokan saja, telinga saja)
- Ingus/sekret kuning-hijau dan kental
- Demam tinggi persisten
- Bisa ada nanah
- Tidak membaik sendiri tanpa antibiotik

## Kapan Antibiotik Dibutuhkan?

**Antibiotik hanya bekerja untuk bakteri.** Minum antibiotik untuk flu virus tidak hanya tidak membantu — tapi aktif merugikan:

1. Membunuh bakteri baik di usus (flora normal)
2. Menyebabkan resistensi antibiotik
3. Efek samping: diare, mual, alergi

Kondisi yang **umumnya** membutuhkan antibiotik:
- Faringitis streptokokus (bukan sembarang sakit tenggorokan)
- Infeksi saluran kemih (ISK)
- Pneumonia bakterial
- Infeksi kulit (selulitis)
- Infeksi telinga tengah (otitis media) pada anak

## Tes Sederhana di Rumah

> Jika gejala flu kamu membaik sendiri dalam 5–7 hari, kemungkinan besar virus. Jika di hari ke-5 kamu makin parah, bukan makin membaik — pertimbangkan kemungkinan infeksi bakteri atau komplikasi.

## Kesimpulan

Jangan minta antibiotik untuk flu. Jangan minum sisa antibiotik kakak untuk sakit tenggorokan. Antibiotik adalah alat presisi — salah sasaran, hasilnya bahaya.`,
    },
    {
      faseSlug: 'fase-2',
      topikSlug: 'tujuh-pertanyaan-klinis',
      content: `## Cara Dokter Menggali Gejala: Framework OLDCARTS

Ketika kamu pergi ke dokter dan dia bertanya banyak hal tentang keluhan kamu, dia sedang menggunakan framework sistematis. Kita bisa pelajari dan pakai sendiri untuk self-assessment.

## OLDCARTS: 7 Dimensi Gejala

### O — Onset (Kapan mulai?)
- Kapan pertama kali muncul?
- Apakah tiba-tiba atau bertahap?
- Apa yang sedang kamu lakukan saat itu?

*Nyeri dada yang muncul mendadak saat istirahat berbeda signifikannya dengan nyeri yang muncul perlahan selama beberapa jam.*

### L — Location (Di mana?)
- Di mana tepatnya?
- Apakah menjalar ke tempat lain?
- Satu titik atau seluruh area?

### D — Duration (Sudah berapa lama?)
- Terus-menerus atau hilang timbul?
- Makin lama makin lama, atau makin singkat?

### C — Character (Seperti apa rasanya?)
- Tajam, tumpul, terbakar, berdenyut, menusuk, tertekan?
- Karakter nyeri sering memberi petunjuk sumber masalah

*Nyeri terbakar di dada tengah setelah makan → kemungkinan GERD. Nyeri tertekan di dada kiri saat aktivitas → perlu evaluasi jantung.*

### A — Aggravating/Alleviating (Apa yang memperparah/meringankan?)
- Apakah bertambah parah saat bergerak, makan, bernapas, atau posisi tertentu?
- Apakah membaik dengan istirahat, makan, posisi tertentu, atau obat?

### R — Radiation (Apakah menjalar?)
- Apakah rasa sakit/gejala menjalar ke tempat lain?

*Nyeri bahu kanan setelah makan berlemak bisa merupakan referred pain dari kantung empedu.*

### T — Time course (Pola waktu)
- Apakah episodik atau konstan?
- Apakah ada pola (pagi hari, setelah makan, saat stres)?
- Makin buruk atau makin baik dibanding kemarin?

### S — Severity (Seberapa parah?)
- Skala 1–10, berapa?
- Apakah mengganggu aktivitas sehari-hari?
- Apakah sampai membangunkan dari tidur?

> Nyeri yang membangunkan dari tidur hampir selalu lebih serius dari nyeri yang hanya terasa saat aktivitas.

## Cara Pakainya

Sebelum memutuskan apakah perlu ke dokter atau tidak, tanyakan 7 hal ini pada dirimu sendiri. Catat jawabannya. Ini akan membantu kamu:

1. Menilai sendiri apakah gejala tergolong serius
2. Memberikan informasi yang akurat ke dokter
3. Memantau apakah kondisi membaik atau memburuk

## Contoh Penerapan

**"Sakit perut"** yang dideskripsikan dengan OLDCARTS:

*Mulai tadi malam (onset), di kanan bawah (lokasi), sudah 12 jam (durasi), nyeri tajam dan terus-menerus (karakter), makin parah kalau berjalan (aggravating), tidak ada yang meringankan (alleviating), tidak menjalar (radiation), konstan (time course), skala 7/10 (severity).*

Ini bukan "sakit perut biasa" — ini gambaran yang mengarah ke kemungkinan appendisitis. Segera ke IGD.`,
    },
    {
      faseSlug: 'fase-2',
      topikSlug: 'red-flags',
      content: `## Red Flags: Batas antara "Tunggu dan Lihat" dengan "Segera ke IGD"

Salah satu skill terpenting dalam triage mandiri adalah mengenali tanda bahaya. Red flags adalah gejala atau tanda yang — walau terlihat biasa — mengindikasikan kondisi yang mengancam jiwa atau memerlukan evaluasi segera.

## Red Flags Umum (Berlaku untuk Kondisi Apapun)

### Gangguan Kesadaran
- Kebingungan mendadak, disorientasi, tidak mengenali orang dekat
- Pingsan atau hampir pingsan
- Sulit dibangunkan

*Ini adalah tanda gangguan otak — bisa karena stroke, infeksi otak, gula darah rendah, atau kondisi serius lain.*

### Gangguan Pernapasan
- Sesak napas saat istirahat (tanpa riwayat asma)
- Napas cepat (>25x/menit pada dewasa)
- Bibir atau ujung jari membiru (sianosis)
- Tidak bisa berbicara dalam kalimat utuh karena sesak

### Nyeri Dada
- Nyeri dada berat, terasa tertekan, seperti ditindih batu
- Menjalar ke lengan kiri, leher, atau rahang
- Disertai keringat dingin, mual, rasa mau pingsan

*Kombinasi ini adalah tanda khas serangan jantung sampai terbukti bukan.*

### Tanda Infeksi Berat
- Demam > 40°C yang tidak turun dengan obat
- Demam + menggigil hebat + detak jantung cepat (sepsis)
- Demam + leher kaku + takut cahaya (meningitis)
- Demam pada bayi < 3 bulan (APAPUN suhunya)

### Perdarahan
- Batuk darah
- Muntah darah atau muntahan seperti kopi
- BAB hitam pekat seperti ter (melena)
- BAB darah merah segar dalam jumlah banyak
- Perdarahan yang tidak berhenti dalam 10–15 menit dengan tekanan

### Nyeri Mendadak dan Hebat
- Nyeri kepala yang paling parah seumur hidup ("thunderclap headache")
- Nyeri perut hebat yang tiba-tiba (bisa ruptur aneurisma)
- Nyeri punggung bawah + kelemahan kaki + gangguan BAK/BAB

## Red Flags Spesifik per Kondisi

### Demam + Red Flags
- Leher kaku → meningitis
- Ruam merah yang tidak pucat saat ditekan → meningokokemia
- Sesak napas → pneumonia berat

### Sakit Perut + Red Flags
- Kaku papan (perut terasa keras seperti papan) → peritonitis
- Nyeri yang terus memburuk, tidak membaik sama sekali
- Disertai muntah terus-menerus
- Nyeri awalnya di pusar lalu pindah ke kanan bawah → appendisitis

### Sakit Kepala + Red Flags
- Paling parah seumur hidup + onset mendadak
- Disertai penglihatan ganda atau kabur
- Disertai kelemahan separuh badan → stroke

## Aturan Sederhana

> Jika kamu ragu apakah suatu gejala cukup serius untuk ke IGD, tanya dirimu: "Apakah kalau ini ternyata serius dan aku tidak langsung pergi, aku bisa menyesal?"
>
> Jika jawabannya ya — pergi.

Biaya triage yang tidak perlu jauh lebih kecil dari biaya menunggu terlalu lama.`,
    },
    {
      faseSlug: 'fase-2',
      topikSlug: 'gejala-demam',
      content: `## Demam Bukan Penyakit

Ini hal pertama yang perlu diinternalisasi: **demam adalah gejala, bukan penyakit**. Demam adalah respons tubuh terhadap sesuatu — infeksi, inflamasi, bahkan vaksinasi. Tujuan demam adalah menciptakan lingkungan yang kurang bersahabat bagi patogen dan mengaktifkan sel imun.

## Definisi dan Pengukuran

**Suhu normal**: 36.1°C – 37.2°C (rektal sedikit lebih tinggi)

| Suhu | Klasifikasi |
|---|---|
| 37.3 – 38°C | Subfebris (sedikit di atas normal) |
| 38 – 39°C | Demam ringan |
| 39 – 40°C | Demam sedang |
| > 40°C | Demam tinggi — perlu perhatian khusus |
| > 41°C | Hiperpireksia — darurat |

**Cara ukur terbaik**: rektal (terutama anak < 3 tahun), aksila (ketiak) dikurangi 0.5°C dari hasil rektal.

## Pola Demam dan Artinya

Dokter dulu sangat memperhatikan pola demam karena bisa mengindikasikan penyebab:

- **Demam kontinu** (tidak turun): infeksi bakteri seperti tifoid, pneumonia
- **Demam remiten** (turun tapi tidak normal): banyak kondisi infeksi
- **Demam intermiten** (naik turun periodik): malaria, abses
- **Demam ondulans** (naik turun perlahan): brucellosis, limfoma

## Kapan Demam Perlu Diturunkan?

Tidak semua demam perlu obat penurun panas. Panduan:

**Pertimbangkan menurunkan jika:**
- Demam > 38.5°C dan terasa tidak nyaman
- Ada riwayat kejang demam
- Tidak bisa minum dengan baik karena tidak nyaman
- Suhu > 40°C (untuk mencegah komplikasi)

**Tidak perlu buru-buru kalau:**
- Demam 37.5–38.5°C dan masih mau minum dan bermain (anak)
- Demam pasca vaksin (2–3 hari pertama)
- Gejala lain ringan

## Red Flags pada Demam

Segera ke IGD jika demam disertai:
- Leher kaku atau sakit kepala hebat
- Ruam yang tidak pucat saat ditekan
- Sesak napas atau napas cepat
- Kesadaran menurun atau kebingungan
- Kejang (baru pertama kali)
- Demam > 3 hari tanpa perbaikan

**Khusus bayi dan anak:**
- Bayi < 3 bulan dengan suhu > 38°C → IGD langsung
- Anak < 2 tahun dengan demam > 3 hari tanpa sumber jelas

## Manajemen Demam di Rumah

1. **Perbanyak minum** — demam meningkatkan kehilangan cairan
2. **Pakaian tipis** — jangan diselimuti tebal kalau demam
3. **Kompres hangat** (bukan dingin) di dahi, ketiak, selangkangan
4. **Paracetamol** 10–15 mg/kgBB per dosis (anak), 500–1000 mg per dosis (dewasa)
5. **Pantau terus** — apakah membaik atau ada gejala baru?`,
    },
    {
      faseSlug: 'fase-2',
      topikSlug: 'gejala-saluran-napas',
      content: `## Mengenali Masalah Saluran Napas

Saluran napas terbagi dua: **atas** (hidung, sinus, tenggorokan, laring) dan **bawah** (trakea, bronkus, paru-paru). Masalah di keduanya terasa berbeda dan punya implikasi yang berbeda pula.

## Batuk

### Batuk Akut (< 3 minggu)
- Paling sering: infeksi virus saluran napas atas (flu, common cold)
- Biasanya sembuh sendiri
- Batuk produktif (berdahak) vs. batuk kering: keduanya bisa ada

### Batuk Kronis (> 8 minggu)
Perlu investigasi lebih lanjut. Penyebab umum:
- Asma atau hiperreaktif bronkus
- GERD (asam lambung)
- Post-nasal drip (lendir mengalir ke tenggorokan dari sinus)
- Efek samping obat (ACE inhibitor)
- Tuberkulosis (TBC) — batuk > 2 minggu + penurunan berat badan + keringat malam

### Batuk Darah
Selalu memerlukan evaluasi medis. Bisa dari saluran napas, paru, atau (jarang) saluran cerna.

## Sesak Napas

### Panduan Cepat

| Sesak + ... | Kemungkinan |
|---|---|
| Riwayat asma, membaik dengan bronkodilator | Serangan asma |
| Nyeri dada, detak jantung tidak teratur | Masalah jantung |
| Demam, batuk produktif | Pneumonia |
| Onset tiba-tiba, nyeri dada pleuritik | Pneumothorax |
| Tungkai bengkak, setelah perjalanan panjang | Emboli paru |

### Red Flags Sesak Napas
- Tidak bisa berbicara dalam kalimat utuh
- Penggunaan otot bantu napas (terlihat otot leher dan dada kerja keras)
- Bibir biru (sianosis)
- Napas > 25x/menit
- SpO2 < 94% (jika ada pulse oximeter)

## Nyeri Tenggorokan

Paling sering disebabkan virus → tidak butuh antibiotik.

**Kapan curiga strep (butuh antibiotik)?** Gunakan kriteria Centor:
- Demam > 38°C
- Eksudat di tonsil (bercak putih)
- Pembengkakan kelenjar leher
- Tidak ada batuk

Jika 3–4 kriteria terpenuhi, konsultasi dokter untuk pertimbangkan tes dan antibiotik.

## Pilek dan Hidung Tersumbat

Pilek jernih → biasanya virus (common cold)
Pilek kuning/hijau kental > 10 hari → kemungkinan sinusitis bakterial

**Ingat**: pilek yang berubah kuning di hari 3–5 adalah normal (perubahan sel imun), bukan tanda infeksi bakteri.

## Mengi (Wheezing)

Suara "ngik-ngik" saat bernapas menandakan penyempitan saluran napas. Bisa karena:
- Asma
- Bronkitis akut
- Anafilaksis (reaksi alergi berat — darurat!)
- Benda asing (pada anak)

Mengi + sesak berat + biru = darurat absolut.`,
    },
    {
      faseSlug: 'fase-2',
      topikSlug: 'gejala-pencernaan',
      content: `## Sistem Pencernaan: Pipa Sepanjang 9 Meter

Dari mulut sampai anus, saluran cerna adalah satu pipa panjang yang bisa bermasalah di mana saja. Kuncinya adalah lokasi gejala, karakter, dan gejala penyerta.

## Mual dan Muntah

### Penyebab Umum
- Gastroenteritis viral ("muntaber") — paling sering
- Keracunan makanan — onset cepat (1–6 jam setelah makan)
- Motion sickness
- Kehamilan (trimester 1)
- Obat-obatan (NSAID, antibiotik, kemoterapi)

### Red Flags Muntah
- Muntah darah atau seperti kopi hitam → perdarahan saluran cerna
- Muntah proyektil pada bayi baru lahir → pilorik stenosis
- Muntah + sakit kepala hebat + kaku leher → meningitis
- Muntah berulang > 24 jam + tanda dehidrasi berat

### Tanda Dehidrasi
Ringan: mulut kering, haus
Sedang: urin gelap, pusing saat berdiri
Berat: tidak kencing > 8 jam, mata cekung, tidak mau minum, kesadaran menurun

## Diare

**Diare** = BAB cair > 3x sehari.

### Diare Akut (< 2 minggu)
Paling sering: infeksi virus (norovirus, rotavirus). Sembuh sendiri 3–5 hari dengan hidrasi adekuat.

### Kapan Perlu ke Dokter?
- Diare berdarah (kemungkinan E.coli, Salmonella, Shigella)
- Diare > 7 hari
- Tanda dehidrasi berat
- Demam > 38.5°C
- Usia lanjut atau bayi < 6 bulan

### Penanganan di Rumah
- **ORS (Oralit)** adalah terapi utama — bukan antibiotik, bukan antidiare
- Makan tetap dilanjutkan (makanan lunak)
- Hindari susu sementara (pada anak)
- Probiotik bisa membantu memperpendek durasi

## Nyeri Perut

Lokasi nyeri perut sangat membantu:

| Lokasi | Kemungkinan |
|---|---|
| Kanan atas | Kantung empedu, hati |
| Kiri atas | Lambung, limpa |
| Kanan bawah | Usus buntu, ovarium kanan |
| Kiri bawah | Divertikulitis, ovarium kiri |
| Pusar | Usus kecil, usus buntu (awal) |
| Seluruh perut | Peritonitis, IBS, gas |

### Red Flags Nyeri Perut
- Nyeri sangat hebat tiba-tiba
- Perut kaku seperti papan
- Nyeri yang terus memburuk
- Nyeri di kanan bawah + demam + mual (appendisitis)
- Nyeri disertai pingsan atau tekanan darah turun

## Heartburn dan GERD

Rasa terbakar di dada tengah setelah makan, terutama saat berbaring, adalah tanda asam lambung naik (refluks). Bisa dikelola dengan:
- Makan porsi kecil tapi sering
- Tidak berbaring dalam 2–3 jam setelah makan
- Antasida atau H2 blocker (ranitidin, famotidin)
- Hindari pemicu: kopi, coklat, makanan asam, pedas, alkohol

Gejala GERD yang persisten > 2 minggu atau disertai kesulitan menelan perlu evaluasi dokter.`,
    },
    {
      faseSlug: 'fase-3',
      topikSlug: 'obat-otc-dasar',
      content: `## Kotak Obat Ideal di Rumah

OTC (Over The Counter) adalah obat yang bisa dibeli tanpa resep. Bukan berarti bebas risiko — tapi dengan pengetahuan yang benar, obat-obat ini sangat berguna untuk penanganan kondisi ringan.

## Paracetamol (Acetaminophen)

**Fungsi**: Penurun demam (antipiretik) dan pereda nyeri (analgesik)

**Cara kerja**: Menghambat sintesis prostaglandin di otak, menurunkan ambang suhu dan nyeri.

**Dosis dewasa**: 500–1000 mg per dosis, setiap 4–6 jam, maksimal 4000 mg/hari
**Dosis anak**: 10–15 mg/kgBB per dosis

**Keunggulan**: Aman untuk lambung, aman untuk ibu hamil (dosis normal), aman untuk orang dengan masalah ginjal ringan

**Perhatian**:
- BERBAHAYA untuk liver jika dosis berlebihan atau dikombinasi alkohol
- Banyak obat flu kombinasi sudah mengandung paracetamol — hitung totalnya!

## Ibuprofen (NSAID)

**Fungsi**: Anti-inflamasi, penurun demam, pereda nyeri

**Cara kerja**: Menghambat COX-1 dan COX-2, mengurangi produksi prostaglandin

**Dosis dewasa**: 200–400 mg per dosis, setiap 6–8 jam, dengan makan

**Keunggulan**: Lebih efektif dari paracetamol untuk nyeri inflamasi (otot, sendi, dismenore)

**Perhatian**:
- Tidak boleh untuk: ulkus lambung aktif, gagal ginjal, kehamilan (terutama trimester 3)
- Selalu minum bersama makanan atau susu
- Tidak untuk bayi < 6 bulan
- Hati-hati pada lansia

## Antasida

**Fungsi**: Menetralisir asam lambung untuk gejala maag akut

**Contoh**: Aluminium hidroksida + magnesium hidroksida (kombinasi umum)

**Cara pakai**: 1–2 tablet atau 1–2 sendok makan, 1 jam setelah makan atau saat gejala muncul

**Perhatian**:
- Hanya untuk gejala akut — bukan untuk penggunaan rutin jangka panjang
- Bisa mengganggu penyerapan obat lain — jarak 2 jam dengan obat lain

## Oralit / ORS

**Fungsi**: Menggantikan cairan dan elektrolit yang hilang akibat diare atau muntah

**Komposisi ideal**: Glukosa + natrium + kalium + klorida (standar WHO)

**Cara buat sendiri**: 1 liter air matang + 6 sendok teh gula + 1/2 sendok teh garam

**Kapan pakai**: Diare atau muntah apapun — ini adalah terapi utama, bukan antidiare

## Antihistamin

**Fungsi**: Meredakan gejala alergi (bersin, gatal, mata merah, biduran)

**Generasi 1 (difenhidramin, CTM)**: Lebih efektif tapi mengantuk
**Generasi 2 (loratadin, setirizin)**: Kurang mengantuk, lebih disukai untuk siang hari

**Dosis**: Sesuai kemasan — biasanya sekali atau dua kali sehari

## Oralit untuk Anak vs Dewasa

Untuk anak, pastikan menggunakan oralit yang sesuai konsentrasi. Jangan beri minuman olahraga (seperti Pocari) sebagai pengganti — konsentrasi elektrolitnya tidak tepat untuk anak dengan diare.

## Yang TIDAK Perlu Ada di Kotak Obat

- Antibiotik tanpa resep (berbahaya, menyebabkan resistensi)
- Obat flu kombinasi yang tidak jelas kandungannya
- Steroid oral tanpa petunjuk dokter`,
    },
    {
      faseSlug: 'fase-3',
      topikSlug: 'dosis-dan-aturan-pakai',
      content: `## Dosis Bukan Sekadar "Berapa Banyak"

Kesalahan dosis adalah salah satu penyebab utama efek samping obat yang seharusnya bisa dihindari. Dan kesalahan itu tidak selalu dalam bentuk terlalu banyak — terlalu sedikit pun bisa membuat obat tidak efektif.

## Empat Dimensi Dosis

### 1. Jumlah per Dosis
Dosis dewasa ≠ dosis anak. Dan dosis anak tidak dihitung berdasarkan usia saja, tapi **berat badan**.

Contoh paracetamol:
- Dewasa (>60 kg): 500–1000 mg
- Anak 20 kg: 200–300 mg (10–15 mg/kgBB)
- Bayi 5 kg: 50–75 mg

Produk sirup anak biasanya sudah diformulasi dengan konsentrasi yang tepat — ikuti petunjuk kemasannya.

### 2. Frekuensi dan Interval
"3x sehari" bukan berarti pagi-siang-malam seenaknya. Secara farmakokinetik:
- 3x sehari = setiap 8 jam
- 4x sehari = setiap 6 jam
- 2x sehari = setiap 12 jam

Kenapa penting? Karena obat perlu menjaga kadar tertentu dalam darah agar efektif.

### 3. Durasi
Antibiotik harus diminum sampai habis meski sudah merasa membaik. Kenapa? Karena:
- Bakteri yang tersisa (walau sedikit) bisa bertahan dan menjadi resisten
- Gejala membaik bukan berarti infeksi sudah bersih

Tapi untuk obat simtomatik (pereda gejala seperti paracetamol), tidak perlu dilanjutkan jika gejala sudah hilang.

### 4. Kondisi Makan
- **Bersama makanan**: ibuprofen, metformin, banyak antibiotik (untuk kurangi iritasi lambung)
- **Perut kosong**: beberapa antibiotik (amoksisilin bisa dengan atau tanpa makan, tapi azithromisin lebih baik perut kosong)
- **1 jam sebelum makan**: omeprazol (PPI) untuk efek maksimal

## Overdosis: Tidak Selalu Dramatis

Overdosis paracetamol adalah salah satu overdosis yang paling berbahaya justru karena tidak langsung terasa. Kamu bisa mengonsumsi terlalu banyak selama beberapa hari tanpa gejala, tapi kerusakan liver sudah terjadi.

**Batas aman paracetamol dewasa: 4 gram (4000 mg) per hari**

Jika kamu minum:
- Paracetamol 3x500 mg = 1500 mg/hari ✓
- + Obat flu yang mengandung paracetamol 3x500 mg = tambah 1500 mg
- **Total = 3000 mg → masih dalam batas, tapi hati-hati**

Cek selalu kandungan obat kombinasi!

## Aturan Praktis

> Simpan obat di tempat yang terhindar dari panas, cahaya langsung, dan lembab. Kamar mandi bukan tempat yang baik (panas dan lembab).
>
> Selalu cek tanggal kadaluarsa. Buang obat yang kadaluarsa.
>
> Jangan berbagi obat resep dengan orang lain. Kondisi medis, berat badan, dan interaksi obat bisa berbeda.`,
    },
    {
      faseSlug: 'fase-3',
      topikSlug: 'kontraindikasi',
      content: `## Kontraindikasi: Kapan Obat Menjadi Bahaya

Kontraindikasi adalah kondisi di mana suatu obat tidak boleh digunakan karena risiko bahayanya lebih besar dari manfaatnya. Mengenali ini bisa mencegah kecelakaan medis.

## Kontraindikasi Penting per Obat

### Ibuprofen / NSAID
**Jangan gunakan jika:**
- Ulkus lambung aktif atau riwayat perdarahan lambung
- Gagal ginjal (mengurangi aliran darah ke ginjal)
- Kehamilan trimester 3 (risiko penutupan ductus arteriosus prematur)
- Alergi aspirin atau NSAID lain
- Kondisi kardiovaskular berat (meningkatkan risiko serangan jantung)

**Hati-hati jika:**
- Usia > 65 tahun (risiko perdarahan lambung lebih tinggi)
- Sedang konsumsi antikoagulan (warfarin, heparin)
- Memiliki tekanan darah tinggi

### Aspirin
**Jangan gunakan untuk:**
- Anak < 12 tahun dengan infeksi virus → risiko Reye syndrome (kerusakan otak dan hati)
- Kehamilan (terutama trimester 3)

### Antihistamin Generasi 1 (CTM, difenhidramin)
**Hati-hati jika:**
- Glaukoma (meningkatkan tekanan mata)
- Hipertrofi prostat (bisa menghambat BAK)
- Lansia (risiko jatuh karena kantuk)
- Sedang menyetir atau mengoperasikan mesin

### Dekongestan (pseudoefedrin, fenilefrin)
**Jangan gunakan jika:**
- Hipertensi tidak terkontrol
- Penyakit jantung
- Hipertiroid
- Glaukoma

## Interaksi Obat yang Perlu Diketahui

### Paracetamol + Alkohol
Kombinasi ini bisa menyebabkan kerusakan hati yang serius. Bahkan dalam dosis "normal", jika dikombinasikan dengan konsumsi alkohol reguler, risiko hepatotoksisitas meningkat drastis.

### NSAID + Antikoagulan
Ibuprofen + warfarin = risiko perdarahan yang meningkat signifikan. Jika kamu konsumsi pengencer darah, konsultasikan SEMUA obat baru dengan dokter atau apoteker.

### Antibiotik + Kontrasepsi Oral
Beberapa antibiotik (rifampisin adalah yang paling kuat) bisa mengurangi efektivitas pil KB. Gunakan kontrasepsi backup selama penggunaan antibiotik dan 7 hari sesudahnya.

### Antasida + Obat Lain
Antasida bisa mengikat obat lain dan mengurangi penyerapannya. Jarak minimal 2 jam antara antasida dan obat lain.

## Kelompok Rentan

### Ibu Hamil
- **Aman**: paracetamol (dosis normal, hindari konsumsi berlebihan)
- **Hindari**: ibuprofen dan NSAID lain (terutama trimester 3), aspirin dosis tinggi
- **Selalu konsultasi**: untuk apapun selain paracetamol dosis tunggal

### Bayi dan Anak Kecil
- Ibuprofen tidak untuk bayi < 6 bulan
- Aspirin tidak untuk anak (risiko Reye syndrome)
- Obat batuk dan pilek kombinasi tidak direkomendasikan untuk anak < 6 tahun
- Dosis selalu berdasarkan berat badan

### Lansia
- Hati-hati NSAID (ginjal dan lambung lebih rentan)
- Antihistamin generasi 1 bisa menyebabkan kebingungan dan risiko jatuh
- Interaksi obat lebih sering terjadi (karena biasanya banyak konsumsi obat rutin)`,
    },
    {
      faseSlug: 'fase-4',
      topikSlug: 'traffic-light-system',
      content: `## Sistem Traffic Light: Framework Triage Mandiri

Triage adalah proses memilah pasien berdasarkan urgensi penanganan. Di IGD, ini dilakukan oleh perawat terlatih. Tapi dalam kehidupan sehari-hari, kamu perlu melakukan versi sederhananya sendiri.

## Tiga Kategori Triage

### Hijau — Tangani Sendiri
Kondisi yang bisa dikelola di rumah dengan self-care dan observasi.

**Ciri-ciri kondisi hijau:**
- Gejala ringan dan tidak bertambah buruk
- Tidak ada red flags
- Sudah pernah mengalami kondisi serupa dan tahu cara mengatasinya
- Orang dewasa sehat tanpa komorbiditas
- Gejala sudah berlangsung < 24–48 jam dan tidak memburuk

**Contoh kondisi hijau:**
- Flu ringan, pilek, batuk tanpa sesak
- Demam rendah (< 38.5°C) pada dewasa sehat, responsif terhadap paracetamol
- Diare tanpa darah, tanpa tanda dehidrasi berat
- Luka kecil yang bisa dibersihkan dan ditutup
- Sakit kepala tegang yang responsif terhadap analgesik

### Kuning — Pantau Ketat, Siap ke Dokter
Kondisi yang perlu diawasi lebih dekat. Tidak perlu IGD sekarang, tapi harus ada rencana jika memburuk.

**Ciri-ciri kondisi kuning:**
- Gejala sedang — cukup mengganggu tapi tidak mengancam jiwa
- Ada beberapa faktor risiko (usia, komorbiditas)
- Tidak responsif terhadap self-treatment setelah 24–48 jam
- Gejala sudah > 3 hari tanpa perbaikan jelas

**Contoh kondisi kuning:**
- Demam > 3 hari meski sudah minum paracetamol
- Diare > 5 hari atau ada tanda dehidrasi ringan-sedang
- Nyeri tenggorokan parah tanpa perbaikan > 3 hari
- Batuk produktif > 7 hari
- Gejala yang memburuk setelah sempat membaik

**Tindakan kuning:**
- Hubungi dokter atau fasilitas kesehatan untuk konsultasi
- Pantau gejala setiap beberapa jam
- Siapkan diri untuk pergi jika ada perubahan ke merah

### Merah — Segera ke IGD
Kondisi yang memerlukan evaluasi dan penanganan medis segera. Jangan tunda, jangan tunggu.

**Ciri-ciri kondisi merah:**
- Ada satu atau lebih red flags
- Gejala yang mengancam jiwa atau bisa memburuk cepat
- Nyeri yang sangat hebat, tidak responsif terhadap apapun
- Gangguan pada fungsi vital (pernapasan, kesadaran, sirkulasi)

**Contoh kondisi merah:**
- Sesak napas berat saat istirahat
- Nyeri dada dengan karakteristik serangan jantung
- Demam + leher kaku + fotofobia
- Darah dari saluran cerna
- Kehilangan kesadaran atau kebingungan akut
- Bayi < 3 bulan dengan demam apapun

## Faktor yang Menggeser Kategori ke Merah

- Usia ekstrem (bayi sangat muda, lansia > 75 tahun)
- Immunocompromised (HIV, kemoterapi, steroid jangka panjang)
- Kehamilan
- Penyakit kronis (diabetes, gagal jantung, gagal ginjal)
- Gejala tidak biasa atau tidak sesuai pola yang dikenal

## Aturan Emas

> Ketika ragu antara kuning dan merah, selalu pilih merah.
> Biaya salah ke IGD tidak perlu jauh lebih kecil dari biaya terlambat mendapatkan pertolongan.`,
    },
    {
      faseSlug: 'fase-4',
      topikSlug: 'decision-tree-demam',
      content: `## Decision Tree: Demam pada Orang Dewasa

Gunakan panduan ini setiap kali menghadapi demam — baik dirimu sendiri maupun orang dewasa di sekitarmu.

## Langkah 1: Ukur Suhu

Selalu mulai dengan suhu yang terukur, bukan perasaan. Ukur dengan termometer yang tepat.

- < 38°C: bukan demam (atau subfebris) — lanjut observasi biasa
- 38–39°C: demam ringan — lanjut ke langkah 2
- 39–40°C: demam sedang — lanjut ke langkah 2 dengan urgensi lebih tinggi
- > 40°C: demam tinggi → berikan antipiretik SEGERA dan evaluasi cepat
- > 41°C: hiperpireksia → IGD

## Langkah 2: Cek Red Flags

**Segera ke IGD jika ada salah satu:**
- Leher kaku atau sangat sulit menundukkan kepala
- Ruam yang tidak pucat saat ditekan
- Kesadaran menurun atau kebingungan
- Sesak napas signifikan
- Kejang (jika pertama kali)
- Tidak bisa minum sama sekali
- Demam > 40°C yang tidak turun dalam 1 jam setelah antipiretik

## Langkah 3: Identifikasi Sumber

Cari petunjuk penyebab demam:

**Saluran napas atas**: pilek, bersin, sakit tenggorokan, batuk kering
→ Kemungkinan infeksi virus, tangani simtomatik

**Saluran napas bawah**: batuk produktif, sesak napas, nyeri dada
→ Pertimbangkan pneumonia, konsultasi dokter

**Saluran kemih**: nyeri/terbakar saat BAK, sering BAK, nyeri pinggang
→ Kemungkinan ISK, konsultasi dokter untuk antibiotik yang tepat

**Pencernaan**: mual, muntah, diare
→ Kemungkinan gastroenteritis, tangani dengan hidrasi

**Tanpa sumber jelas (fever of unknown origin)**:
→ Jika > 3 hari, konsultasi dokter

## Langkah 4: Penanganan

### Demam Ringan-Sedang tanpa Red Flags
1. Paracetamol 500–1000 mg setiap 6 jam (jika perlu)
2. Minum banyak (air putih, oralit, sup)
3. Istirahat
4. Kompres hangat (bukan dingin!)
5. Pantau setiap 4–6 jam

### Pantauan yang Harus Dilakukan
- Apakah demam turun dalam 2 jam setelah antipiretik?
- Apakah ada gejala baru yang muncul?
- Apakah kondisi umum memburuk?

## Langkah 5: Evaluasi Perkembangan

**Hari ke-1 sampai 3**: Pantau di rumah jika kondisi stabil dan responsif terhadap antipiretik

**Hari ke-3**: Jika demam masih ada dan tidak ada perbaikan → konsultasi dokter

**Kapan saja**: Jika ada perubahan ke kondisi lebih buruk → jangan tunggu besok

## Catatan Khusus

**Demam pasca vaksinasi**: Normal selama 1–3 hari. Bisa diberikan paracetamol. Tidak perlu ke dokter kecuali ada red flags atau berlangsung > 3 hari.

**Demam berulang**: Jika kamu atau anggota keluarga mengalami demam periodik yang muncul rutin setiap beberapa minggu, ini perlu evaluasi dokter — bisa jadi ada kondisi underlying.`,
    },
    {
      faseSlug: 'fase-4',
      topikSlug: 'decision-tree-anak',
      content: `## Anak Bukan Orang Dewasa Kecil

Ini adalah prinsip utama pediatri. Anak memiliki fisiologi, respons terhadap penyakit, dan ambang batas yang berbeda dari orang dewasa. Terutama bayi dan anak di bawah 5 tahun.

## Perbedaan Kunci Anak vs Dewasa

| Aspek | Bayi/Anak Kecil | Dewasa |
|---|---|---|
| Cadangan cairan | Lebih sedikit, dehidrasi lebih cepat | Lebih banyak |
| Imunitas | Belum matang | Lebih terlatih |
| Kapasitas napas | Lebih kecil, kerja lebih keras | Lebih besar |
| Komunikasi | Tidak bisa verbalisasi gejala | Bisa |
| Tanda vital normal | Nadi dan napas lebih cepat | Lebih lambat |

## Demam pada Anak: Panduan Berbasis Usia

### Bayi < 3 Bulan
**Demam berapapun (≥ 38°C rektal) = IGD langsung**

Kenapa? Karena:
- Sistem imun belum matang
- Tidak bisa menunjukkan gejala spesifik
- Infeksi serius (meningitis, sepsis) bisa berkembang sangat cepat
- Sumber demam sering tidak jelas

Jangan tunggu, jangan coba tangani sendiri.

### Bayi 3–6 Bulan
- Demam > 38°C: hubungi dokter dalam hari yang sama
- Demam + terlihat sakit parah → IGD

### Anak 6 Bulan – 2 Tahun
- Demam ≤ 38.9°C, anak aktif dan minum dengan baik: observasi di rumah
- Demam > 39.4°C: berikan antipiretik, pantau
- Demam > 3 hari: konsultasi dokter

### Anak > 2 Tahun
Lebih mirip dengan panduan dewasa, tapi tetap lebih sensitif

## Red Flags Anak (Segera ke IGD)

- Napas cepat atau sulit bernapas
- Bibir atau kuku membiru
- Tidak mau minum sama sekali (risiko dehidrasi)
- Tidak buang air kecil > 8 jam (tanda dehidrasi berat)
- Mata sangat cekung
- Tidak mau bermain sama sekali, sangat lemas
- Tangis lemah atau mengerang
- Ruam yang tidak pucat saat ditekan
- Kejang (jika pertama kali)
- Fontanel (ubun-ubun) yang cembung pada bayi

## Tanda Dehidrasi pada Anak

### Ringan
- Mulut dan bibir kering
- Lebih jarang buang air kecil dari biasanya
- Sedikit lebih rewel

### Sedang
- Mata sedikit cekung
- Air mata berkurang
- Urin gelap

### Berat
- Mata sangat cekung, ubun-ubun cekung pada bayi
- Tidak ada air mata saat menangis
- Tidak kencing > 8 jam
- Sangat lemas, tidak responsif normal
- → IGD segera

## Penanganan Diare dan Muntah pada Anak

1. **ORS (oralit)** adalah terapi utama
2. Berikan sedikit-sedikit tapi sering (5–10 ml setiap 2–3 menit)
3. Jangan hentikan ASI
4. Lanjutkan makan jika anak mau — jangan dipuasakan
5. Hindari jus buah dan minuman manis (memperburuk diare)

## Kapan Anak Tidak Perlu ke IGD

- Demam < 38.5°C dan anak aktif, minum baik
- Flu ringan tanpa sesak napas
- Diare tanpa darah, tanpa tanda dehidrasi
- Batuk tanpa sesak napas
- Sakit tenggorokan ringan

Ingat: rewel dan menangis adalah cara bayi berkomunikasi — bukan selalu tanda kondisi serius. Yang lebih mengkhawatirkan adalah bayi yang tiba-tiba sangat diam dan lemas.`,
    },
  ]

  for (const m of materiData) {
    const topikId = await getTopikId(supabase, m.faseSlug, m.topikSlug)
    const { error } = await supabase
      .from('materi')
      .upsert({ topik_id: topikId, content: m.content }, { onConflict: 'topik_id' })
    if (error) throw error
  }

  console.log('✅ Materi seeded')
}
