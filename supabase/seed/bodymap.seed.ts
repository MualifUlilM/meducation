import type { SupabaseClient } from '@supabase/supabase-js'

export async function seedBodyMap(supabase: SupabaseClient) {
  // Get topik_id for anatomi-fungsional
  const { data: topikData } = await supabase
    .from('topik')
    .select('id, fase!inner(slug)')
    .eq('slug', 'anatomi-fungsional')
    .eq('fase.slug', 'fase-1')
    .single()

  const anatomiTopikId = topikData?.id ?? null

  const zonaData = [
    {
      slug: 'kepala-leher',
      name: 'Kepala & Leher',
      icon: '🧠',
      color: '#4f80ff',
      bg_color: '#e8eeff',
      description: 'Otak, sinus, tenggorokan, dan struktur leher',
      order_num: 1,
      topik_id: anatomiTopikId,
      organ: [
        { name: 'Otak', description: 'Pusat kendali seluruh tubuh. Mengatur pikiran, gerakan, emosi, dan fungsi otomatis.', order_num: 1 },
        { name: 'Sinus', description: 'Rongga udara di tulang kepala di sekitar hidung. Menghangatkan dan melembabkan udara pernapasan.', order_num: 2 },
        { name: 'Tenggorokan (Faring)', description: 'Saluran yang menghubungkan mulut dan hidung ke laring dan esofagus.', order_num: 3 },
        { name: 'Laring', description: 'Kotak suara. Berisi pita suara dan berperan sebagai katup untuk mencegah makanan masuk ke paru.', order_num: 4 },
        { name: 'Kelenjar Getah Bening', description: 'Filter sistem limfatik yang sering membengkak saat infeksi aktif di area sekitarnya.', order_num: 5 },
        { name: 'Tiroid', description: 'Kelenjar di leher depan yang mengatur metabolisme, energi, dan suhu tubuh.', order_num: 6 },
      ],
      gejala: [
        { text: 'Sakit kepala (tension, migrain, atau tekanan sinus)', order_num: 1 },
        { text: 'Hidung tersumbat atau pilek', order_num: 2 },
        { text: 'Nyeri tenggorokan saat menelan', order_num: 3 },
        { text: 'Kelenjar leher membengkak dan nyeri tekan', order_num: 4 },
        { text: 'Perubahan suara (serak)', order_num: 5 },
        { text: 'Nyeri wajah atau tekanan di sekitar hidung (sinusitis)', order_num: 6 },
      ],
      redflag: [
        { text: 'Leher kaku + demam + sakit kepala hebat (suspek meningitis)', order_num: 1 },
        { text: 'Sakit kepala paling parah seumur hidup yang onset mendadak (suspek SAH)', order_num: 2 },
        { text: 'Bengkak di leher yang menyebabkan kesulitan bernapas atau menelan', order_num: 3 },
        { text: 'Kelemahan separuh wajah atau tubuh + bicara pelo (suspek stroke)', order_num: 4 },
      ],
      referred_pain: [
        { source: 'Serangan jantung', destination: 'Nyeri rahang bawah kiri', order_num: 1 },
        { source: 'Iritasi diafragma', destination: 'Nyeri bahu kanan atau kiri', order_num: 2 },
      ],
    },
    {
      slug: 'dada',
      name: 'Dada',
      icon: '🫁',
      color: '#4f80ff',
      bg_color: '#e8eeff',
      description: 'Paru-paru, jantung, esofagus, dan pembuluh darah besar',
      order_num: 2,
      topik_id: anatomiTopikId,
      organ: [
        { name: 'Paru-paru', description: 'Organ pertukaran gas: memasukkan oksigen ke darah dan mengeluarkan CO2. Ada kiri dan kanan.', order_num: 1 },
        { name: 'Jantung', description: 'Pompa yang mendorong darah ke seluruh tubuh. Terletak sedikit ke kiri dari tengah dada.', order_num: 2 },
        { name: 'Esofagus', description: 'Pipa yang membawa makanan dari tenggorokan ke lambung, melewati rongga dada.', order_num: 3 },
        { name: 'Aorta', description: 'Pembuluh darah terbesar yang meninggalkan jantung dan mendistribusikan darah ke seluruh tubuh.', order_num: 4 },
      ],
      gejala: [
        { text: 'Nyeri dada (perlu dikarakterisasi lebih lanjut)', order_num: 1 },
        { text: 'Sesak napas (dispnea)', order_num: 2 },
        { text: 'Batuk (kering atau berdahak)', order_num: 3 },
        { text: 'Jantung berdebar-debar (palpitasi)', order_num: 4 },
        { text: 'Mengi (wheezing)', order_num: 5 },
        { text: 'Rasa terbakar di dada tengah (heartburn/GERD)', order_num: 6 },
      ],
      redflag: [
        { text: 'Nyeri dada tertekan + keringat dingin + menjalar ke lengan kiri (suspek serangan jantung)', order_num: 1 },
        { text: 'Sesak napas mendadak berat saat istirahat', order_num: 2 },
        { text: 'Batuk darah (hemoptisis)', order_num: 3 },
        { text: 'Bibir atau kuku membiru (sianosis)', order_num: 4 },
      ],
      referred_pain: [
        { source: 'Serangan jantung', destination: 'Lengan kiri, rahang, punggung atas', order_num: 1 },
        { source: 'GERD berat', destination: 'Nyeri punggung tengah', order_num: 2 },
      ],
    },
    {
      slug: 'perut',
      name: 'Perut',
      icon: '🫃',
      color: '#2ec97a',
      bg_color: '#e0faf0',
      description: 'Lambung, usus, hati, kantung empedu, pankreas',
      order_num: 3,
      topik_id: anatomiTopikId,
      organ: [
        { name: 'Lambung', description: 'Menampung dan mencerna makanan dengan asam klorida dan enzim. Berlokasi di kiri atas perut.', order_num: 1 },
        { name: 'Hati (Liver)', description: 'Organ terbesar, di kanan atas. Memetabolisme zat, memproduksi empedu, menyimpan glikogen.', order_num: 2 },
        { name: 'Kantung Empedu', description: 'Menyimpan empedu yang diproduksi hati untuk dicurahkan saat makan berlemak.', order_num: 3 },
        { name: 'Pankreas', description: 'Menghasilkan enzim pencernaan dan hormon insulin/glukagon. Terletak di belakang lambung.', order_num: 4 },
        { name: 'Usus Buntu (Apendiks)', description: 'Kantong kecil di persimpangan usus halus dan besar, di kanan bawah. Fungsi tidak sepenuhnya dipahami.', order_num: 5 },
        { name: 'Usus Halus', description: 'Penyerapan nutrisi utama. Panjang ~6–7 meter, melingkar di rongga perut.', order_num: 6 },
        { name: 'Usus Besar (Kolon)', description: 'Menyerap air dan elektrolit dari sisa makanan, membentuk feses.', order_num: 7 },
        { name: 'Kandung Kemih', description: 'Menampung urin sebelum dikeluarkan. Terletak di perut bawah.', order_num: 8 },
      ],
      gejala: [
        { text: 'Nyeri perut (lokasi sangat penting)', order_num: 1 },
        { text: 'Mual dan muntah', order_num: 2 },
        { text: 'Diare atau konstipasi', order_num: 3 },
        { text: 'Kembung dan gas', order_num: 4 },
        { text: 'Rasa tidak nyaman setelah makan berlemak', order_num: 5 },
        { text: 'Nyeri saat BAK atau sering BAK', order_num: 6 },
        { text: 'Perubahan warna urin (gelap, merah)', order_num: 7 },
      ],
      redflag: [
        { text: 'Perut kaku seperti papan (tanda peritonitis)', order_num: 1 },
        { text: 'Nyeri kanan bawah yang makin parah + demam (suspek appendisitis)', order_num: 2 },
        { text: 'Muntah darah atau BAB hitam seperti ter', order_num: 3 },
        { text: 'Nyeri perut hebat tiba-tiba tanpa penyebab jelas', order_num: 4 },
      ],
      referred_pain: [
        { source: 'Appendisitis awal', destination: 'Nyeri di sekitar pusar', order_num: 1 },
        { source: 'Batu ginjal', destination: 'Nyeri menjalar ke selangkangan', order_num: 2 },
      ],
    },
    {
      slug: 'pinggang-punggung',
      name: 'Pinggang & Punggung',
      icon: '🦴',
      color: '#ffaa00',
      bg_color: '#fff8e0',
      description: 'Ginjal, tulang belakang, otot punggung',
      order_num: 4,
      topik_id: anatomiTopikId,
      organ: [
        { name: 'Ginjal', description: 'Menyaring darah dan menghasilkan urin. Ada dua, terletak di belakang rongga perut, setinggi pinggang.', order_num: 1 },
        { name: 'Ureter', description: 'Saluran yang membawa urin dari ginjal ke kandung kemih. Batu ginjal sering tersangkut di sini.', order_num: 2 },
        { name: 'Tulang Belakang (Vertebra)', description: 'Kolom tulang yang melindungi sumsum tulang belakang. Terdiri dari 33 vertebra.', order_num: 3 },
        { name: 'Otot Punggung', description: 'Sekelompok otot yang menstabilkan tulang belakang dan memungkinkan gerakan.', order_num: 4 },
      ],
      gejala: [
        { text: 'Nyeri pinggang bawah (low back pain)', order_num: 1 },
        { text: 'Nyeri ketuk di sudut costovertebral (bisa tanda masalah ginjal)', order_num: 2 },
        { text: 'Nyeri tajam yang menjalar dari pinggang ke selangkangan (kolik ureter)', order_num: 3 },
        { text: 'Kaku punggung terutama di pagi hari', order_num: 4 },
        { text: 'Nyeri yang menjalar ke tungkai bawah (sciatica)', order_num: 5 },
      ],
      redflag: [
        { text: 'Nyeri punggung + kelemahan kaki + gangguan BAK/BAB (suspek cauda equina syndrome)', order_num: 1 },
        { text: 'Nyeri punggung hebat mendadak pada penderita hipertensi (suspek diseksi aorta)', order_num: 2 },
        { text: 'Nyeri punggung + demam tinggi + nyeri ketuk costovertebral (pielonefritis)', order_num: 3 },
      ],
      referred_pain: [
        { source: 'Batu ginjal', destination: 'Nyeri ke selangkangan, skrotum, atau labia', order_num: 1 },
        { source: 'Pankreatitis', destination: 'Nyeri tembus ke punggung tengah', order_num: 2 },
      ],
    },
    {
      slug: 'ekstremitas',
      name: 'Ekstremitas',
      icon: '🦾',
      color: '#ff4d6a',
      bg_color: '#fff0f2',
      description: 'Sendi, otot, tulang, pembuluh darah, dan saraf perifer',
      order_num: 5,
      topik_id: anatomiTopikId,
      organ: [
        { name: 'Sendi', description: 'Tempat pertemuan dua tulang atau lebih. Dilindungi tulang rawan dan cairan sinovial.', order_num: 1 },
        { name: 'Otot', description: 'Menghasilkan gerakan. Bisa cedera (strain), kram, atau mengalami inflamasi (miositis).', order_num: 2 },
        { name: 'Tulang', description: 'Struktur keras yang memberi bentuk dan melindungi organ. Bisa patah (fraktur) atau infeksi (osteomielitis).', order_num: 3 },
        { name: 'Pembuluh Darah', description: 'Arteri dan vena yang mengalirkan darah. Sumbatan bisa mengakibatkan iskemia ekstremitas.', order_num: 4 },
        { name: 'Saraf Perifer', description: 'Menghantarkan sinyal sensorik dan motorik. Cedera atau terjepit menyebabkan nyeri, mati rasa, atau kelemahan.', order_num: 5 },
      ],
      gejala: [
        { text: 'Nyeri sendi (arthralgia) atau radang sendi (arthritis)', order_num: 1 },
        { text: 'Pembengkakan sendi atau jaringan lunak', order_num: 2 },
        { text: 'Kram otot', order_num: 3 },
        { text: 'Mati rasa atau kesemutan (paresthesia)', order_num: 4 },
        { text: 'Kelemahan ekstremitas', order_num: 5 },
        { text: 'Tungkai atau lengan terasa dingin, pucat, atau nyeri saat aktivitas', order_num: 6 },
      ],
      redflag: [
        { text: 'Sendi merah, panas, bengkak hebat, tidak bisa digerakkan sama sekali (suspek septik artritis)', order_num: 1 },
        { text: 'Kelemahan tiba-tiba separuh tubuh (suspek stroke)', order_num: 2 },
        { text: 'Tungkai pucat, dingin, nyeri hebat tiba-tiba (suspek iskemia akut)', order_num: 3 },
        { text: 'Bengkak satu tungkai + nyeri betis setelah perjalanan panjang (suspek DVT)', order_num: 4 },
      ],
      referred_pain: [
        { source: 'Herniasi diskus lumbal', destination: 'Nyeri menjalar ke tungkai bawah (sciatica)', order_num: 1 },
        { source: 'Herniasi diskus servikal', destination: 'Nyeri menjalar ke lengan', order_num: 2 },
      ],
    },
  ]

  for (const zona of zonaData) {
    const { organ, gejala, redflag, referred_pain, ...zonaBase } = zona

    // Upsert zona
    const { data: zonaInserted, error: zonaError } = await supabase
      .from('bodymap_zona')
      .upsert(zonaBase, { onConflict: 'slug' })
      .select('id')
      .single()

    if (zonaError) throw zonaError
    const zonaId = zonaInserted.id

    // Delete existing related data to avoid duplicates on re-seed
    await Promise.all([
      supabase.from('bodymap_organ').delete().eq('zona_id', zonaId),
      supabase.from('bodymap_gejala').delete().eq('zona_id', zonaId),
      supabase.from('bodymap_redflag').delete().eq('zona_id', zonaId),
      supabase.from('bodymap_referred_pain').delete().eq('zona_id', zonaId),
    ])

    // Insert related data
    await Promise.all([
      supabase.from('bodymap_organ').insert(organ.map((o) => ({ ...o, zona_id: zonaId }))),
      supabase.from('bodymap_gejala').insert(gejala.map((g) => ({ ...g, zona_id: zonaId }))),
      supabase.from('bodymap_redflag').insert(redflag.map((r) => ({ ...r, zona_id: zonaId }))),
      supabase.from('bodymap_referred_pain').insert(referred_pain.map((rp) => ({ ...rp, zona_id: zonaId }))),
    ])
  }

  console.log('✅ BodyMap seeded')
}
