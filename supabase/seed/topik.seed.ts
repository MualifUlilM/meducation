import type { SupabaseClient } from '@supabase/supabase-js'

export async function seedTopik(supabase: SupabaseClient) {
  // Get fase IDs
  const { data: faseData, error: faseError } = await supabase
    .from('fase')
    .select('id, slug')
    .order('order_num')

  if (faseError) throw faseError

  const faseMap: Record<string, string> = {}
  for (const fase of faseData ?? []) {
    faseMap[fase.slug] = fase.id
  }

  const topikData = [
    // Fase 1
    {
      fase_id: faseMap['fase-1'],
      slug: 'anatomi-fungsional',
      title: 'Peta Tubuh & Organ',
      description: 'Kenali peta fungsional tubuh: organ apa ada di mana, dan apa artinya kalau organ itu bermasalah.',
      icon: '🫀',
      order_num: 1,
      duration: '15 menit',
      xp_reward: 50,
    },
    {
      fase_id: faseMap['fase-1'],
      slug: 'sistem-imun',
      title: 'Sistem Imun & Inflamasi',
      description: 'Pahami bagaimana tubuh melawan penyakit: dari inflamasi akut sampai respons imun adaptif.',
      icon: '🛡️',
      order_num: 2,
      duration: '20 menit',
      xp_reward: 60,
    },
    {
      fase_id: faseMap['fase-1'],
      slug: 'virus-vs-bakteri',
      title: 'Virus vs Bakteri',
      description: 'Perbedaan fundamental antara infeksi virus dan bakteri — dan kenapa ini penting untuk keputusan pengobatan.',
      icon: '🦠',
      order_num: 3,
      duration: '15 menit',
      xp_reward: 50,
    },
    // Fase 2
    {
      fase_id: faseMap['fase-2'],
      slug: 'tujuh-pertanyaan-klinis',
      title: '7 Pertanyaan Klinis',
      description: 'Cara dokter menggali informasi gejala secara sistematis. Pelajari OLDCARTS dan cara menggunakannya.',
      icon: '❓',
      order_num: 1,
      duration: '20 menit',
      xp_reward: 60,
    },
    {
      fase_id: faseMap['fase-2'],
      slug: 'red-flags',
      title: 'Red Flags yang Tidak Boleh Diabaikan',
      description: 'Tanda bahaya yang harus membuat kamu segera ke IGD, bukan tunggu besok atau self-medicate.',
      icon: '🚨',
      order_num: 2,
      duration: '25 menit',
      xp_reward: 70,
    },
    {
      fase_id: faseMap['fase-2'],
      slug: 'gejala-demam',
      title: 'Membaca Gejala Demam',
      description: 'Demam bukan penyakit, tapi sinyal. Pelajari cara membaca pola demam dan apa yang perlu diwaspadai.',
      icon: '🌡️',
      order_num: 3,
      duration: '20 menit',
      xp_reward: 60,
    },
    {
      fase_id: faseMap['fase-2'],
      slug: 'gejala-saluran-napas',
      title: 'Gejala Saluran Napas',
      description: 'Batuk, pilek, sesak napas, nyeri dada — bedakan yang ringan dari yang harus segera ditangani.',
      icon: '🫁',
      order_num: 4,
      duration: '20 menit',
      xp_reward: 60,
    },
    {
      fase_id: faseMap['fase-2'],
      slug: 'gejala-pencernaan',
      title: 'Gejala Pencernaan & Perut',
      description: 'Mual, muntah, diare, nyeri perut — kenali pola dan kapan perlu evaluasi medis segera.',
      icon: '🤢',
      order_num: 5,
      duration: '25 menit',
      xp_reward: 70,
    },
    // Fase 3
    {
      fase_id: faseMap['fase-3'],
      slug: 'obat-otc-dasar',
      title: 'Obat OTC yang Wajib Ada di Rumah',
      description: 'Paracetamol, ibuprofen, antasida, ORS — apa yang perlu ada di kotak obat rumah dan cara pakainya.',
      icon: '💊',
      order_num: 1,
      duration: '30 menit',
      xp_reward: 80,
    },
    {
      fase_id: faseMap['fase-3'],
      slug: 'dosis-dan-aturan-pakai',
      title: 'Dosis & Aturan Pakai yang Benar',
      description: 'Overdosis bukan hanya soal banyak — timing, interval, dan kondisi tubuh semua berperan.',
      icon: '📋',
      order_num: 2,
      duration: '20 menit',
      xp_reward: 60,
    },
    {
      fase_id: faseMap['fase-3'],
      slug: 'kontraindikasi',
      title: 'Kontraindikasi & Interaksi Obat',
      description: 'Kapan suatu obat berbahaya — kondisi tertentu, kombinasi obat, dan kelompok khusus yang harus hati-hati.',
      icon: '⚠️',
      order_num: 3,
      duration: '25 menit',
      xp_reward: 70,
    },
    // Fase 4
    {
      fase_id: faseMap['fase-4'],
      slug: 'traffic-light-system',
      title: 'Sistem Traffic Light Triage',
      description: 'Framework hijau-kuning-merah untuk memutuskan respons yang tepat terhadap gejala apapun.',
      icon: '🚦',
      order_num: 1,
      duration: '20 menit',
      xp_reward: 60,
    },
    {
      fase_id: faseMap['fase-4'],
      slug: 'decision-tree-demam',
      title: 'Decision Tree: Demam',
      description: 'Panduan langkah demi langkah untuk menilai dan merespons demam pada orang dewasa.',
      icon: '🌡️',
      order_num: 2,
      duration: '20 menit',
      xp_reward: 60,
    },
    {
      fase_id: faseMap['fase-4'],
      slug: 'decision-tree-anak',
      title: 'Decision Tree: Gejala pada Anak',
      description: 'Anak bukan orang dewasa kecil — ambang batas, red flags, dan cara evaluasi yang berbeda.',
      icon: '👶',
      order_num: 3,
      duration: '25 menit',
      xp_reward: 70,
    },
  ]

  // Remove entries with undefined fase_id
  const validTopik = topikData.filter((t) => t.fase_id !== undefined)

  const { error } = await supabase
    .from('topik')
    .upsert(validTopik, { onConflict: 'fase_id,slug' })
  if (error) throw error
  console.log('✅ Topik seeded')
}
