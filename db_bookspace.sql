
-- ==========================================
-- DATABASE BOOKSPACE
-- Sistem Manajemen Data Buku
-- ==========================================

-- Membuat database
CREATE DATABASE IF NOT EXISTS db_bookspace;

-- Menggunakan database
USE db_bookspace;

-- Membuat tabel buku
CREATE TABLE IF NOT EXISTS buku (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(150) NOT NULL,
    penulis VARCHAR(100) NOT NULL,
    penerbit VARCHAR(100) NOT NULL,
    tahun_terbit INT NOT NULL,
    stok INT NOT NULL DEFAULT 0
);

-- Memasukkan 5 data simulasi buku
INSERT INTO buku (judul, penulis, penerbit, tahun_terbit, stok)
VALUES
('Dasar Pemrograman', 'Andi Saputra', 'Media Ilmu', 2022, 10),
('Belajar Jaringan', 'Budi Santoso', 'Tekno Pustaka', 2023, 8),
('Pengantar Database', 'Siti Rahma', 'Informatika', 2021, 15),
('Dasar Cloud Computing', 'Rizky Pratama', 'Digital Press', 2024, 12),
('Pemrograman Web', 'Dewi Lestari', 'Media Teknologi', 2023, 7);

-- Menguji hasil database
SELECT * FROM buku;
