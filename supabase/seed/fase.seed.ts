import type { SupabaseClient } from '@supabase/supabase-js'

export async function seedFase(supabase: SupabaseClient) {
  const data = [
    {
      slug: 'fase-1',
      title: 'Fondasi',
      description:
        'Pelajari peta tubuh, cara kerja sistem imun, dan perbedaan infeksi virus vs bakteri. Ini pondasi untuk semua yang kita pelajari selanjutnya.',
      icon: '🧬',
      order_num: 1,
    },
    {
      slug: 'fase-2',
      title: 'Membaca Gejala',
      description:
        'Pelajari cara bertanya seperti dokter, kenali red flags yang tidak boleh diabaikan, dan pahami gejala per sistem tubuh.',
      icon: '🩺',
      order_num: 2,
    },
    {
      slug: 'fase-3',
      title: 'Farmakologi OTC',
      description:
        'Obat-obat yang bisa dibeli bebas, cara kerjanya, dosis yang benar, dan kapan tidak boleh dipakai.',
      icon: '💊',
      order_num: 3,
    },
    {
      slug: 'fase-4',
      title: 'Triage Framework',
      description:
        'Sistem traffic light: hijau tangani sendiri, kuning pantau ketat, merah langsung IGD. Decision tree untuk kondisi umum.',
      icon: '🚦',
      order_num: 4,
    },
  ]

  const { error } = await supabase.from('fase').upsert(data, { onConflict: 'slug' })
  if (error) throw error
  console.log('✅ Fase seeded')
}
