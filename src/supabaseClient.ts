import { createClient } from '@supabase/supabase-js'

// Ambil dari .env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY

// JANGAN throw di sini: file ini di-import halaman Blog lewat App.tsx,
// jadi satu error di sini bikin seluruh web blank.
// Kalau env kosong, matikan Supabase-nya saja — halaman blog
// tinggal tampilkan empty/error state, halaman lain tetap jalan.
export const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null

export const isSupabaseConfigured = supabase !== null

if (!isSupabaseConfigured) {
  console.warn('Supabase belum dikonfigurasi (VITE_SUPABASE_URL / VITE_SUPABASE_KEY kosong). Halaman blog dinonaktifkan. Cek file .env lo bro!')
}
