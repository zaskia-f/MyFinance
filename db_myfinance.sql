-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 30 Des 2026 pada 15.13
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_myfinance`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `anggaran`
--

CREATE TABLE `anggaran` (
  `id` int(11) NOT NULL,
  `kategori` varchar(100) NOT NULL,
  `batas` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `anggaran`
--

INSERT INTO `anggaran` (`id`, `kategori`, `batas`) VALUES
(1, 'Belanja', 750000),
(2, 'Lainnya', 500000),
(3, 'Makanan', 1000000),
(4, 'Tagihan', 1000000),
(5, 'Transportasi', 500000);

-- --------------------------------------------------------

--
-- Struktur dari tabel `profil`
--

CREATE TABLE `profil` (
  `id` int(11) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `keterangan` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `profil`
--

INSERT INTO `profil` (`id`, `nama`, `keterangan`) VALUES
(1, 'Kelompok 2', 'Mahasiswa Teknik Informatika');

-- --------------------------------------------------------

--
-- Struktur dari tabel `transaksi`
--

CREATE TABLE `transaksi` (
  `id` int(11) NOT NULL,
  `tanggal` date NOT NULL,
  `keterangan` varchar(255) NOT NULL,
  `jenis` varchar(50) NOT NULL,
  `kategori` varchar(100) NOT NULL,
  `nominal` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `transaksi`
--

INSERT INTO `transaksi` (`id`, `tanggal`, `keterangan`, `jenis`, `kategori`, `nominal`) VALUES
(1, '2026-09-04', 'Bensin / Ojek #1', 'Pengeluaran', 'Transportasi', 60000),
(2, '2026-08-21', 'Bensin / Ojek #2', 'Pengeluaran', 'Transportasi', 20000),
(3, '2026-10-20', 'Makan & Minum #3', 'Pengeluaran', 'Makanan', 60000),
(4, '2026-07-08', 'Bensin / Ojek #4', 'Pengeluaran', 'Transportasi', 60000),
(5, '2026-08-21', 'Pemasukan Ke-5', 'Pemasukan', 'Lainnya', 1000000),
(6, '2026-10-19', 'Pengeluaran Lain #6', 'Pengeluaran', 'Lainnya', 70000),
(7, '2026-10-30', 'Bayar Tagihan #7', 'Pengeluaran', 'Tagihan', 200000),
(8, '2026-11-19', 'Bensin / Ojek #8', 'Pengeluaran', 'Transportasi', 80000),
(9, '2026-07-05', 'Pengeluaran Lain #9', 'Pengeluaran', 'Lainnya', 30000),
(10, '2026-08-21', 'Pemasukan Ke-10', 'Pemasukan', 'Lainnya', 2000000),
(11, '2026-08-12', 'Belanja Kebutuhan #11', 'Pengeluaran', 'Belanja', 225000),
(12, '2026-07-20', 'Pengeluaran Lain #12', 'Pengeluaran', 'Lainnya', 80000),
(13, '2026-12-02', 'Bensin / Ojek #13', 'Pengeluaran', 'Transportasi', 40000),
(14, '2026-12-19', 'Pengeluaran Lain #14', 'Pengeluaran', 'Lainnya', 20000),
(15, '2026-10-18', 'Pemasukan Ke-15', 'Pemasukan', 'Lainnya', 1000000),
(16, '2026-11-02', 'Belanja Kebutuhan #16', 'Pengeluaran', 'Belanja', 45000),
(17, '2026-09-27', 'Bensin / Ojek #17', 'Pengeluaran', 'Transportasi', 80000),
(18, '2026-07-02', 'Pengeluaran Lain #18', 'Pengeluaran', 'Lainnya', 80000),
(19, '2026-12-21', 'Bayar Tagihan #19', 'Pengeluaran', 'Tagihan', 500000),
(20, '2026-07-26', 'Pemasukan Ke-20', 'Pemasukan', 'Lainnya', 1800000),
(21, '2026-07-19', 'Bensin / Ojek #21', 'Pengeluaran', 'Transportasi', 10000),
(22, '2026-12-15', 'Bensin / Ojek #22', 'Pengeluaran', 'Transportasi', 80000),
(23, '2026-12-09', 'Belanja Kebutuhan #23', 'Pengeluaran', 'Belanja', 150000),
(24, '2026-08-15', 'Bensin / Ojek #24', 'Pengeluaran', 'Transportasi', 70000),
(25, '2026-08-11', 'Pemasukan Ke-25', 'Pemasukan', 'Lainnya', 600000),
(26, '2026-11-10', 'Pengeluaran Lain #26', 'Pengeluaran', 'Lainnya', 90000),
(27, '2026-10-18', 'Bensin / Ojek #27', 'Pengeluaran', 'Transportasi', 70000),
(28, '2026-07-30', 'Bayar Tagihan #28', 'Pengeluaran', 'Tagihan', 100000),
(29, '2026-12-22', 'Pengeluaran Lain #29', 'Pengeluaran', 'Lainnya', 90000),
(30, '2026-11-22', 'Pemasukan Ke-30', 'Pemasukan', 'Lainnya', 1300000),
(31, '2026-09-22', 'Bensin / Ojek #31', 'Pengeluaran', 'Transportasi', 20000),
(32, '2026-07-17', 'Pengeluaran Lain #32', 'Pengeluaran', 'Lainnya', 70000),
(33, '2026-09-06', 'Makan & Minum #33', 'Pengeluaran', 'Makanan', 80000),
(34, '2026-07-13', 'Bayar Tagihan #34', 'Pengeluaran', 'Tagihan', 300000),
(35, '2026-10-21', 'Pemasukan Ke-35', 'Pemasukan', 'Lainnya', 1200000),
(36, '2026-07-10', 'Belanja Kebutuhan #36', 'Pengeluaran', 'Belanja', 105000),
(37, '2026-10-10', 'Makan & Minum #37', 'Pengeluaran', 'Makanan', 20000),
(38, '2026-12-15', 'Makan & Minum #38', 'Pengeluaran', 'Makanan', 40000),
(39, '2026-11-21', 'Makan & Minum #39', 'Pengeluaran', 'Makanan', 70000),
(40, '2026-08-07', 'Pemasukan Ke-40', 'Pemasukan', 'Lainnya', 700000),
(41, '2026-10-15', 'Belanja Kebutuhan #41', 'Pengeluaran', 'Belanja', 120000),
(42, '2026-10-07', 'Pengeluaran Lain #42', 'Pengeluaran', 'Lainnya', 50000),
(43, '2026-10-02', 'Pengeluaran Lain #43', 'Pengeluaran', 'Lainnya', 20000),
(44, '2026-07-16', 'Makan & Minum #44', 'Pengeluaran', 'Makanan', 90000),
(45, '2026-10-06', 'Pemasukan Ke-45', 'Pemasukan', 'Lainnya', 2300000),
(46, '2026-10-01', 'Belanja Kebutuhan #46', 'Pengeluaran', 'Belanja', 225000),
(47, '2026-07-06', 'Makan & Minum #47', 'Pengeluaran', 'Makanan', 100000),
(48, '2026-12-16', 'Belanja Kebutuhan #48', 'Pengeluaran', 'Belanja', 120000),
(49, '2026-11-08', 'Bensin / Ojek #49', 'Pengeluaran', 'Transportasi', 30000),
(50, '2026-07-09', 'Pemasukan Ke-50', 'Pemasukan', 'Lainnya', 1800000),
(51, '2026-08-19', 'Belanja Kebutuhan #51', 'Pengeluaran', 'Belanja', 240000),
(52, '2026-10-15', 'Makan & Minum #52', 'Pengeluaran', 'Makanan', 80000),
(53, '2026-09-09', 'Makan & Minum #53', 'Pengeluaran', 'Makanan', 80000),
(54, '2026-12-04', 'Belanja Kebutuhan #54', 'Pengeluaran', 'Belanja', 75000),
(55, '2026-10-07', 'Pemasukan Ke-55', 'Pemasukan', 'Lainnya', 1600000),
(56, '2026-09-05', 'Bensin / Ojek #56', 'Pengeluaran', 'Transportasi', 50000),
(57, '2026-11-26', 'Pengeluaran Lain #57', 'Pengeluaran', 'Lainnya', 30000),
(58, '2026-09-20', 'Bayar Tagihan #58', 'Pengeluaran', 'Tagihan', 250000),
(59, '2026-10-15', 'Pengeluaran Lain #59', 'Pengeluaran', 'Lainnya', 20000),
(60, '2026-10-16', 'Pemasukan Ke-60', 'Pemasukan', 'Lainnya', 1000000),
(61, '2026-11-01', 'Belanja Kebutuhan #61', 'Pengeluaran', 'Belanja', 45000),
(62, '2026-09-12', 'Bayar Tagihan #62', 'Pengeluaran', 'Tagihan', 300000),
(63, '2026-10-14', 'Belanja Kebutuhan #63', 'Pengeluaran', 'Belanja', 180000),
(64, '2026-09-26', 'Belanja Kebutuhan #64', 'Pengeluaran', 'Belanja', 75000),
(65, '2026-10-15', 'Pemasukan Ke-65', 'Pemasukan', 'Lainnya', 1100000),
(66, '2026-10-03', 'Bensin / Ojek #66', 'Pengeluaran', 'Transportasi', 10000),
(67, '2026-09-18', 'Belanja Kebutuhan #67', 'Pengeluaran', 'Belanja', 150000),
(68, '2026-10-31', 'Pengeluaran Lain #68', 'Pengeluaran', 'Lainnya', 80000),
(69, '2026-11-30', 'Bensin / Ojek #69', 'Pengeluaran', 'Transportasi', 80000),
(70, '2026-06-30', 'Pemasukan Ke-70', 'Pemasukan', 'Lainnya', 500000),
(71, '2026-11-26', 'Bayar Tagihan #71', 'Pengeluaran', 'Tagihan', 100000),
(72, '2026-11-22', 'Bayar Tagihan #72', 'Pengeluaran', 'Tagihan', 550000),
(73, '2026-08-15', 'Bayar Tagihan #73', 'Pengeluaran', 'Tagihan', 250000),
(74, '2026-08-16', 'Belanja Kebutuhan #74', 'Pengeluaran', 'Belanja', 75000),
(75, '2026-09-13', 'Pemasukan Ke-75', 'Pemasukan', 'Lainnya', 900000),
(76, '2026-10-01', 'Belanja Kebutuhan #76', 'Pengeluaran', 'Belanja', 180000),
(77, '2026-10-27', 'Bayar Tagihan #77', 'Pengeluaran', 'Tagihan', 350000),
(78, '2026-07-27', 'Bensin / Ojek #78', 'Pengeluaran', 'Transportasi', 30000),
(79, '2026-10-11', 'Makan & Minum #79', 'Pengeluaran', 'Makanan', 60000),
(80, '2026-08-02', 'Pemasukan Ke-80', 'Pemasukan', 'Lainnya', 1800000),
(81, '2026-07-06', 'Bayar Tagihan #81', 'Pengeluaran', 'Tagihan', 450000),
(82, '2026-09-07', 'Bayar Tagihan #82', 'Pengeluaran', 'Tagihan', 500000),
(83, '2026-07-18', 'Pengeluaran Lain #83', 'Pengeluaran', 'Lainnya', 20000),
(84, '2026-07-12', 'Makan & Minum #84', 'Pengeluaran', 'Makanan', 80000),
(85, '2026-07-15', 'Pemasukan Ke-85', 'Pemasukan', 'Lainnya', 1600000),
(86, '2026-10-30', 'Bayar Tagihan #86', 'Pengeluaran', 'Tagihan', 400000),
(87, '2026-12-10', 'Belanja Kebutuhan #87', 'Pengeluaran', 'Belanja', 255000),
(88, '2026-09-07', 'Makan & Minum #88', 'Pengeluaran', 'Makanan', 50000),
(89, '2026-08-26', 'Bensin / Ojek #89', 'Pengeluaran', 'Transportasi', 20000),
(90, '2026-09-22', 'Pemasukan Ke-90', 'Pemasukan', 'Lainnya', 2100000),
(91, '2026-09-23', 'Makan & Minum #91', 'Pengeluaran', 'Makanan', 110000),
(92, '2026-09-20', 'Bayar Tagihan #92', 'Pengeluaran', 'Tagihan', 100000),
(93, '2026-12-18', 'Makan & Minum #93', 'Pengeluaran', 'Makanan', 20000),
(94, '2026-12-01', 'Belanja Kebutuhan #94', 'Pengeluaran', 'Belanja', 45000),
(95, '2026-07-28', 'Pemasukan Ke-95', 'Pemasukan', 'Lainnya', 2300000),
(96, '2026-11-20', 'Makan & Minum #96', 'Pengeluaran', 'Makanan', 20000),
(97, '2026-07-08', 'Belanja Kebutuhan #97', 'Pengeluaran', 'Belanja', 165000),
(98, '2026-10-07', 'Belanja Kebutuhan #98', 'Pengeluaran', 'Belanja', 225000),
(99, '2026-07-30', 'Belanja Kebutuhan #99', 'Pengeluaran', 'Belanja', 165000),
(100, '2026-12-17', 'Pemasukan Ke-100', 'Pemasukan', 'Lainnya', 1400000);

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `anggaran`
--
ALTER TABLE `anggaran`
  ADD PRIMARY KEY (`kategori`) USING BTREE,
  ADD UNIQUE KEY `kategori` (`id`) USING BTREE;

--
-- Indeks untuk tabel `profil`
--
ALTER TABLE `profil`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indeks untuk tabel `transaksi`
--
ALTER TABLE `transaksi`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `transaksi`
--
ALTER TABLE `transaksi`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=101;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
