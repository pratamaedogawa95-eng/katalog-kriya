-- Tag penggunaan foto ruangan: 'display' (ruang display), 'simulasi' (ruangan contoh di simulasi), atau 'keduanya'.
-- Baris lama otomatis 'keduanya', jadi tampilan situs tidak berubah sampai Anda mengatur tag.
alter table public.ruangan
  add column if not exists untuk text not null default 'keduanya'
  check (untuk in ('display', 'simulasi', 'keduanya'));
