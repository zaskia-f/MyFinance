const API_URL = "api.php";

let transaksi = [];
let anggaran = {
    "Makanan": 1000000,
    "Transportasi": 500000,
    "Belanja": 750000,
    "Tagihan": 1000000,
    "Lainnya": 500000
};
let profil = {
    nama: "Kelompok 2",
    keterangan: "Mahasiswa Teknik Informatika"
};

let dataRekapBulanan = [];
let halamanAktif = 1;
const dataPerHalaman = 10;
let dataTransaksiTampil = [];

const warnaKategori = {
    "Makanan": "#176b50",
    "Transportasi": "#58a6df",
    "Belanja": "#e8aa57",
    "Tagihan": "#a28add",
    "Lainnya": "#d97888"
};

/* ========================================================================= */
/*                            FUNGSI UMUM                                    */
/* ========================================================================= */

function formatRupiah(angka) {
    return "Rp " + Number(angka).toLocaleString("id-ID");
}

async function muatDataDariServer() {
    try {
        let res = await fetch(`${API_URL}?action=get_all`);
        let data = await res.json();

        transaksi = data.transaksi || [];
        dataTransaksiTampil = transaksi;

        if (data.anggaran && Object.keys(data.anggaran).length > 0) {
            anggaran = data.anggaran;
        }

        if (data.profil) {
            profil = data.profil;
        }

        renderSemuaHalaman();

    } catch (err) {
        console.error("Gagal mengambil data dari MySQL:", err);
    }
}

function renderSemuaHalaman() {
    renderProfil();
    renderDashboard();
    tampilkanKategori();
    tampilkanGrafik();
    renderTabelTransaksi(dataTransaksiTampil, false);
    renderLaporan();
    renderAnggaran();
}

/* ========================================================================= */
/*                         BAGIAN 1: ALGORITMA SORT                          */
/* ========================================================================= */

/* ----------------- BUBBLE SORT (Nominal) ----------------- */

function bubbleSortNominal(data, arah = "asc", statistik = null) {
    let hasil = [...data];
    let n = hasil.length;

    let jumlahPerbandingan = 0;
    let jumlahPertukaran = 0;

    for (let i = 0; i < n - 1; i++) {
        let adaPertukaran = false;

        for (let j = 0; j < n - i - 1; j++) {
            jumlahPerbandingan++;

            let kondisiTukar = arah === "asc"
                ? hasil[j].nominal > hasil[j + 1].nominal
                : hasil[j].nominal < hasil[j + 1].nominal;

            if (kondisiTukar) {
                let temp = hasil[j];
                hasil[j] = hasil[j + 1];
                hasil[j + 1] = temp;

                adaPertukaran = true;
                jumlahPertukaran++;
            }
        }

        if (!adaPertukaran) {
            break;
        }
    }

    if (statistik) {
        statistik.perbandingan = jumlahPerbandingan;
        statistik.pertukaran = jumlahPertukaran;
    }

    return hasil;
}

/* ----------------- AKHIR BUBBLE SORT ----------------- */


/* ----------------- MERGE SORT (Tanggal) ----------------- */

function mergeSortTanggal(data, arah = "desc", statistik = null) {
    if (data.length <= 1) {
        return data;
    }

    let tengah = Math.floor(data.length / 2);

    let bagianKiri = data.slice(0, tengah);
    let bagianKanan = data.slice(tengah);

    let kiriTerurut = mergeSortTanggal(bagianKiri, arah, statistik);
    let kananTerurut = mergeSortTanggal(bagianKanan, arah, statistik);

    return gabungArray(kiriTerurut, kananTerurut, arah, statistik);
}

function gabungArray(kiri, kanan, arah, statistik = null) {
    let hasil = [];
    let indeksKiri = 0;
    let indeksKanan = 0;

    while (indeksKiri < kiri.length && indeksKanan < kanan.length) {

        if (statistik) {
            statistik.perbandingan++;
        }

        let ambilKiri = arah === "desc"
            ? kiri[indeksKiri].tanggal >= kanan[indeksKanan].tanggal
            : kiri[indeksKiri].tanggal <= kanan[indeksKanan].tanggal;

        if (ambilKiri) {
            hasil.push(kiri[indeksKiri]);
            indeksKiri++;
        } else {
            hasil.push(kanan[indeksKanan]);
            indeksKanan++;
        }

        if (statistik) {
            statistik.pergerakan++;
        }
    }

    while (indeksKiri < kiri.length) {
        hasil.push(kiri[indeksKiri]);
        indeksKiri++;

        if (statistik) {
            statistik.pergerakan++;
        }
    }

    while (indeksKanan < kanan.length) {
        hasil.push(kanan[indeksKanan]);
        indeksKanan++;

        if (statistik) {
            statistik.pergerakan++;
        }
    }

    return hasil;
}

/* ----------------- AKHIR MERGE SORT ----------------- */


/* ----------------- PEMANGGIL SORT (transaksi.html) ----------------- */

function urutkanTransaksi() {
    let pilihan = document.getElementById("metode").value;
    let hasil = [];

    let statistik = {
        perbandingan: 0,
        pertukaran: 0,
        pergerakan: 0
    };

    let waktuMulai = performance.now();

    if (pilihan === "bubble-asc") {
        hasil = bubbleSortNominal(transaksi, "asc", statistik);

    } else if (pilihan === "bubble-desc") {
        hasil = bubbleSortNominal(transaksi, "desc", statistik);

    } else if (pilihan === "merge-desc") {
        hasil = mergeSortTanggal(transaksi, "desc", statistik);

    } else if (pilihan === "merge-asc") {
        hasil = mergeSortTanggal(transaksi, "asc", statistik);
    }

    let waktuSelesai = performance.now();
    let durasi = (waktuSelesai - waktuMulai).toFixed(5);

    let infoSort = document.getElementById("infoSort");

    if (pilihan.startsWith("bubble")) {
        infoSort.innerText =
            "Bubble Sort | Data: " + hasil.length +
            " | Perbandingan: " + statistik.perbandingan +
            " | Pertukaran: " + statistik.pertukaran +
            " | Waktu: " + durasi + " ms";

    } else {
        infoSort.innerText =
            "Merge Sort | Data: " + hasil.length +
            " | Perbandingan: " + statistik.perbandingan +
            " | Pergerakan data: " + statistik.pergerakan +
            " | Waktu: " + durasi + " ms";
    }

    renderTabelTransaksi(hasil, true);
}

function resetTransaksi() {
    document.getElementById("infoSort").innerText = "";
    renderTabelTransaksi(transaksi, true);
}

/* ----------------- AKHIR PEMANGGIL SORT ----------------- */


/* ========================================================================= */
/*                         BAGIAN 2: ALGORITMA SEARCH                        */
/* ========================================================================= */

/* ----------------- LINEAR SEARCH (Rekap Bulanan) ----------------- */

function linearSearchLaporan(data, kataKunci, statistik = null) {
    let hasil = [];
    let cari = kataKunci.toLowerCase().trim();

    let jumlahPerbandingan = 0;
    let jumlahDataDiperiksa = 0;

    for (let i = 0; i < data.length; i++) {
        let item = data[i];

        jumlahDataDiperiksa++;

        // Membandingkan kata kunci dengan bulan
        jumlahPerbandingan++;

        let cocokBulan = String(item.bulan)
            .toLowerCase()
            .includes(cari);

        if (cocokBulan) {
            hasil.push(item);
            break;
        }

        // Jika bulan tidak cocok, periksa status
        jumlahPerbandingan++;

        let cocokStatus = String(item.status)
            .toLowerCase()
            .includes(cari);

        if (cocokStatus) {
            hasil.push(item);
            break;
        }
    }

    if (statistik) {
        statistik.dataDiperiksa = jumlahDataDiperiksa;
        statistik.perbandingan = jumlahPerbandingan;
        statistik.ditemukan = hasil.length;
    }

    return hasil;
}

/* ----------------- AKHIR LINEAR SEARCH ----------------- */


/* ----------------- PEMANGGIL LINEAR SEARCH (laporan.html) ----------------- */

function cariLaporanBulanan() {
    let input = document.getElementById("cariLaporan");

    if (!input) return;

    let kataKunci = input.value;
    let infoSearch = document.getElementById("infoSearch");

    if (kataKunci.trim() === "") {
        resetCariLaporan();
        return;
    }

    let statistik = {
        dataDiperiksa: 0,
        perbandingan: 0,
        ditemukan: 0
    };

    let waktuMulai = performance.now();

    let hasil = linearSearchLaporan(
        dataRekapBulanan,
        kataKunci,
        statistik
    );

    let waktuSelesai = performance.now();

    let durasi = (waktuSelesai - waktuMulai).toFixed(5);

    if (infoSearch) {
        infoSearch.innerText =
            "Linear Search | Data diperiksa: " +
            statistik.dataDiperiksa +
            " | Perbandingan: " +
            statistik.perbandingan +
            " | Ditemukan: " +
            statistik.ditemukan +
            " | Waktu: " +
            durasi + " ms";
    }

    renderLaporan(hasil);
}

function resetCariLaporan() {
    let input = document.getElementById("cariLaporan");
    let infoSearch = document.getElementById("infoSearch");

    if (input) {
        input.value = "";
    }

    if (infoSearch) {
        infoSearch.innerText = "";
    }

    renderLaporan(dataRekapBulanan);
}

/* ----------------- AKHIR PEMANGGIL LINEAR SEARCH ----------------- */


/* ========================================================================= */
/*                         BAGIAN 3: PROFIL                                  */
/* ========================================================================= */

function renderProfil() {
    let elNama = document.getElementById("sidebarNama");
    let elKet = document.getElementById("sidebarKet");

    if (elNama) elNama.innerText = profil.nama;
    if (elKet) elKet.innerText = profil.keterangan;

    let inputNama = document.getElementById("inputNamaProfil");
    let inputKet = document.getElementById("inputKetProfil");

    if (inputNama) inputNama.value = profil.nama;
    if (inputKet) inputKet.value = profil.keterangan;
}


/* ========================================================================= */
/*                         BAGIAN 4: DASHBOARD                               */
/* ========================================================================= */

function renderDashboard() {
    if (!document.getElementById("pemasukan")) return;

    let totalPemasukan = 0;
    let totalPengeluaran = 0;

    for (let i = 0; i < transaksi.length; i++) {
        if (transaksi[i].jenis === "Pemasukan") {
            totalPemasukan += Number(transaksi[i].nominal);
        } else {
            totalPengeluaran += Number(transaksi[i].nominal);
        }
    }

    let saldo = totalPemasukan - totalPengeluaran;

    document.getElementById("pemasukan").innerText =
        formatRupiah(totalPemasukan);

    document.getElementById("pengeluaran").innerText =
        formatRupiah(totalPengeluaran);

    document.getElementById("saldo").innerText =
        formatRupiah(saldo);

    document.getElementById("jumlah").innerText =
        transaksi.length;

    let tabelDash = document.getElementById("tabelDashboard");
    tabelDash.innerHTML = "";

    let terbaru = mergeSortTanggal(transaksi, "desc").slice(0, 5);

    if (terbaru.length === 0) {
        tabelDash.innerHTML =
            `<tr><td colspan="5" class="empty">Belum ada data transaksi.</td></tr>`;
        return;
    }

    for (let i = 0; i < terbaru.length; i++) {
        let t = terbaru[i];

        tabelDash.innerHTML += `
            <tr>
                <td>${t.keterangan}</td>
                <td>${t.kategori}</td>
                <td>${t.jenis}</td>
                <td class="${t.jenis === 'Pemasukan' ? 'income' : 'expense'}">
                    ${formatRupiah(t.nominal)}
                </td>
                <td>${t.tanggal}</td>
            </tr>
        `;
    }
}


/* ========================================================================= */
/*                         BAGIAN 5: KATEGORI                                */
/* ========================================================================= */

function tampilkanKategori() {
    let donut = document.getElementById("donut");

    if (!donut) return;

    let totalPerKategori = {
        "Makanan": 0,
        "Transportasi": 0,
        "Belanja": 0,
        "Tagihan": 0,
        "Lainnya": 0
    };

    let jumlahTransaksiKategori = {
        "Makanan": 0,
        "Transportasi": 0,
        "Belanja": 0,
        "Tagihan": 0,
        "Lainnya": 0
    };

    let totalKeluar = 0;

    for (let i = 0; i < transaksi.length; i++) {
        let t = transaksi[i];

        if (t.jenis === "Pengeluaran") {
            totalPerKategori[t.kategori] += Number(t.nominal);
            jumlahTransaksiKategori[t.kategori] += 1;
            totalKeluar += Number(t.nominal);
        }
    }

    document.getElementById("totalKategori").innerText =
        formatRupiah(totalKeluar);

    let bagianGradient = [];
    let sudutAwal = 0;
    let htmlLegenda = "";
    let htmlDetail = "";

    for (let nama in totalPerKategori) {
        let nilai = totalPerKategori[nama];

        let persen = totalKeluar > 0
            ? (nilai / totalKeluar) * 100
            : 0;

        let sudutAkhir = sudutAwal + (persen * 3.6);

        bagianGradient.push(
            `${warnaKategori[nama]} ${sudutAwal}deg ${sudutAkhir}deg`
        );

        sudutAwal = sudutAkhir;

        htmlLegenda += `
            <div class="legend-item">
                <span class="dot" style="background:${warnaKategori[nama]}"></span>
                ${nama} (${Math.round(persen)}%)
            </div>
        `;

        htmlDetail += `
            <div class="kategori-item">
                <div class="kategori-item-header">
                    <strong>${nama} (${jumlahTransaksiKategori[nama]} transaksi)</strong>
                    <span>${formatRupiah(nilai)} (${Math.round(persen)}%)</span>
                </div>
                <div class="progress-track">
                    <div class="progress-fill"
                        style="width:${persen}%; background:${warnaKategori[nama]};">
                    </div>
                </div>
            </div>
        `;
    }

    donut.style.background = totalKeluar > 0
        ? `conic-gradient(${bagianGradient.join(",")})`
        : "#e9edf0";

    document.getElementById("legend").innerHTML = htmlLegenda;

    let listDetail = document.getElementById("listDetailKategori");

    if (listDetail) {
        listDetail.innerHTML = htmlDetail;
    }
}


/* ========================================================================= */
/*                         BAGIAN 6: GRAFIK                                  */
/* ========================================================================= */

function tampilkanGrafik() {
    let grafik = document.getElementById("grafik");

    if (!grafik) return;

    let jumlahBulan = Number(document.getElementById("periode").value);

    let sekarang = new Date();
    let daftarBulan = [];

    for (let i = jumlahBulan - 1; i >= 0; i--) {
        let tgl = new Date(
            sekarang.getFullYear(),
            sekarang.getMonth() - i,
            1
        );

        daftarBulan.push({
            bulan: tgl.getMonth(),
            tahun: tgl.getFullYear(),
            nama: tgl.toLocaleDateString("id-ID", {
                month: "short"
            }),
            total: 0
        });
    }

    for (let i = 0; i < transaksi.length; i++) {
        let t = transaksi[i];

        if (t.jenis === "Pengeluaran") {
            let tgl = new Date(t.tanggal + "T00:00:00");

            for (let j = 0; j < daftarBulan.length; j++) {
                if (
                    tgl.getMonth() === daftarBulan[j].bulan &&
                    tgl.getFullYear() === daftarBulan[j].tahun
                ) {
                    daftarBulan[j].total += Number(t.nominal);
                }
            }
        }
    }

    let nilaiMaksimal = 0;

    for (let i = 0; i < daftarBulan.length; i++) {
        if (daftarBulan[i].total > nilaiMaksimal) {
            nilaiMaksimal = daftarBulan[i].total;
        }
    }

    grafik.innerHTML = "";

    for (let i = 0; i < daftarBulan.length; i++) {
        let tinggi = nilaiMaksimal > 0
            ? (daftarBulan[i].total / nilaiMaksimal) * 140
            : 3;

        grafik.innerHTML += `
            <div class="bar-group">
                <div class="bar"
                    style="height:${tinggi}px"
                    title="${formatRupiah(daftarBulan[i].total)}">
                </div>
                <small>${daftarBulan[i].nama}</small>
            </div>
        `;
    }
}


/* ========================================================================= */
/*                         BAGIAN 7: TABEL TRANSAKSI                         */
/* ========================================================================= */

function renderTabelTransaksi(data = null, resetHalaman = false) {
    let tabel = document.getElementById("daftarTransaksi");

    if (!tabel) return;

    if (data !== null) {
        dataTransaksiTampil = data;

    } else if (dataTransaksiTampil.length === 0 && transaksi.length > 0) {
        dataTransaksiTampil = transaksi;
    }

    if (resetHalaman) {
        halamanAktif = 1;
    }

    let totalData = dataTransaksiTampil.length;

    let totalHalaman = Math.max(
        1,
        Math.ceil(totalData / dataPerHalaman)
    );

    if (halamanAktif > totalHalaman) {
        halamanAktif = totalHalaman;
    }

    let indeksAwal = (halamanAktif - 1) * dataPerHalaman;
    let indeksAkhir = indeksAwal + dataPerHalaman;

    let potonganData = dataTransaksiTampil.slice(
        indeksAwal,
        indeksAkhir
    );

    tabel.innerHTML = "";

    if (potonganData.length === 0) {
        tabel.innerHTML =
            `<tr><td colspan="7" class="empty">Belum ada transaksi tercatat.</td></tr>`;

        renderPagination(0, 1, 0, 0);
        return;
    }

    for (let i = 0; i < potonganData.length; i++) {
        let t = potonganData[i];

        tabel.innerHTML += `
            <tr>
                <td>${t.keterangan}</td>
                <td>${t.kategori}</td>
                <td>${t.jenis}</td>
                <td class="${t.jenis === 'Pemasukan' ? 'income' : 'expense'}">
                    ${formatRupiah(t.nominal)}
                </td>
                <td><span class="status">Tercatat</span></td>
                <td>${t.tanggal}</td>
                <td>
                    <button class="delete" onclick="hapusTransaksi(${t.id})">
                        Hapus
                    </button>
                </td>
            </tr>
        `;
    }

    renderPagination(
        totalData,
        totalHalaman,
        indeksAwal + 1,
        Math.min(indeksAkhir, totalData)
    );
}

function renderPagination(totalData, totalHalaman, mulai, selesai) {
    let wadah = document.getElementById("paginationTransaksi");

    if (!wadah) return;

    if (totalData === 0) {
        wadah.innerHTML = "";
        return;
    }

    let tombolHtml = `
        <button class="page-btn"
            onclick="gantiHalaman(${halamanAktif - 1})"
            ${halamanAktif === 1 ? "disabled" : ""}>
            &laquo; Prev
        </button>
    `;

    for (let i = 1; i <= totalHalaman; i++) {
        tombolHtml += `
            <button class="page-btn ${i === halamanAktif ? "active" : ""}"
                onclick="gantiHalaman(${i})">
                ${i}
            </button>
        `;
    }

    tombolHtml += `
        <button class="page-btn"
            onclick="gantiHalaman(${halamanAktif + 1})"
            ${halamanAktif === totalHalaman ? "disabled" : ""}>
            Next &raquo;
        </button>
    `;

    wadah.innerHTML = `
        <span>
            Menampilkan <strong>${mulai}-${selesai}</strong>
            dari <strong>${totalData}</strong> transaksi
        </span>
        <div class="pagination-buttons">
            ${tombolHtml}
        </div>
    `;
}

function gantiHalaman(halaman) {
    let totalHalaman = Math.max(
        1,
        Math.ceil(dataTransaksiTampil.length / dataPerHalaman)
    );

    if (halaman < 1 || halaman > totalHalaman) return;

    halamanAktif = halaman;

    renderTabelTransaksi(null, false);
}

async function hapusTransaksi(id) {
    await fetch(`${API_URL}?action=delete_transaksi`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: id
        })
    });

    transaksi = transaksi.filter(function (item) {
        return Number(item.id) !== Number(id);
    });

    dataTransaksiTampil = dataTransaksiTampil.filter(function (item) {
        return Number(item.id) !== Number(id);
    });

    renderTabelTransaksi(dataTransaksiTampil, false);
}


/* ========================================================================= */
/*                         BAGIAN 8: LAPORAN                                 */
/* ========================================================================= */

function renderLaporan(dataTampil = null) {
    let tabelLaporan = document.getElementById("tabelLaporanBulanan");

    if (!tabelLaporan) return;

    if (dataTampil === null) {
        let totalMasuk = 0;
        let totalKeluar = 0;
        let jumlahTransaksiKeluar = 0;

        let transaksiKeluar = [];
        let rekapBulan = {};

        for (let i = 0; i < transaksi.length; i++) {
            let t = transaksi[i];

            let kunciBulan = t.tanggal.slice(0, 7);

            if (!rekapBulan[kunciBulan]) {
                rekapBulan[kunciBulan] = {
                    masuk: 0,
                    keluar: 0
                };
            }

            if (t.jenis === "Pemasukan") {
                totalMasuk += Number(t.nominal);

                rekapBulan[kunciBulan].masuk += Number(t.nominal);

            } else {
                totalKeluar += Number(t.nominal);

                jumlahTransaksiKeluar++;

                transaksiKeluar.push(t);

                rekapBulan[kunciBulan].keluar += Number(t.nominal);
            }
        }

        let rataKeluar = jumlahTransaksiKeluar > 0
            ? Math.round(totalKeluar / jumlahTransaksiKeluar)
            : 0;

        document.getElementById("lapRataKeluar").innerText =
            formatRupiah(rataKeluar);

        if (transaksiKeluar.length > 0) {
            let urutNominal = bubbleSortNominal(
                transaksiKeluar,
                "desc"
            );

            document.getElementById("lapMaxKeluar").innerText =
                formatRupiah(urutNominal[0].nominal);

            document.getElementById("lapKetMax").innerText =
                urutNominal[0].keterangan +
                " (" + urutNominal[0].tanggal + ")";

        } else {
            document.getElementById("lapMaxKeluar").innerText = "Rp 0";
            document.getElementById("lapKetMax").innerText = "-";
        }

        let rasio = totalMasuk > 0
            ? Math.round(
                ((totalMasuk - totalKeluar) / totalMasuk) * 100
            )
            : 0;

        document.getElementById("lapRasio").innerText =
            rasio + "%";

        let daftarKunci = Object.keys(rekapBulan).sort().reverse();

        dataRekapBulanan = daftarKunci.map(function (k) {
            let item = rekapBulan[k];

            let selisih = item.masuk - item.keluar;

            return {
                bulan: k,
                masuk: item.masuk,
                keluar: item.keluar,
                selisih: selisih,
                status: selisih >= 0 ? "Surplus" : "Defisit"
            };
        });

        dataTampil = dataRekapBulanan;
    }

    tabelLaporan.innerHTML = "";

    if (dataTampil.length === 0) {
        tabelLaporan.innerHTML =
            `<tr><td colspan="5" class="empty">Data laporan tidak ditemukan.</td></tr>`;

        return;
    }

    for (let i = 0; i < dataTampil.length; i++) {
        let item = dataTampil[i];

        let badge = item.selisih >= 0
            ? `<span class="status">Surplus</span>`
            : `<span class="status-danger">Defisit</span>`;

        tabelLaporan.innerHTML += `
            <tr>
                <td><strong>${item.bulan}</strong></td>
                <td class="income">${formatRupiah(item.masuk)}</td>
                <td class="expense">${formatRupiah(item.keluar)}</td>
                <td><strong>${formatRupiah(item.selisih)}</strong></td>
                <td>${badge}</td>
            </tr>
        `;
    }
}


/* ========================================================================= */
/*                         BAGIAN 9: EKSPOR CSV                              */
/* ========================================================================= */

function eksporCSV() {
    if (transaksi.length === 0) {
        alert("Tidak ada data transaksi untuk diunduh.");
        return;
    }

    let baris = [
        "Tanggal,Deskripsi,Kategori,Jenis,Nominal"
    ];

    for (let i = 0; i < transaksi.length; i++) {
        let t = transaksi[i];

        baris.push(
            `${t.tanggal},"${t.keterangan}",${t.kategori},${t.jenis},${t.nominal}`
        );
    }

    let blob = new Blob(
        [baris.join("\n")],
        {
            type: "text/csv;charset=utf-8;"
        }
    );

    let url = URL.createObjectURL(blob);

    let link = document.createElement("a");

    link.href = url;
    link.download = "Laporan_MyFinance.csv";

    link.click();
}


/* ========================================================================= */
/*                         BAGIAN 10: ANGGARAN                               */
/* ========================================================================= */

function renderAnggaran() {
    let wadah = document.getElementById("daftarAnggaran");

    if (!wadah) return;

    let terpakai = {
        "Makanan": 0,
        "Transportasi": 0,
        "Belanja": 0,
        "Tagihan": 0,
        "Lainnya": 0
    };

    for (let i = 0; i < transaksi.length; i++) {
        if (transaksi[i].jenis === "Pengeluaran") {
            terpakai[transaksi[i].kategori] +=
                Number(transaksi[i].nominal);
        }
    }

    wadah.innerHTML = "";

    for (let kat in anggaran) {
        let batas = Number(anggaran[kat]);

        let pakai = terpakai[kat] || 0;

        let persen = batas > 0
            ? Math.min((pakai / batas) * 100, 100)
            : 0;

        let warnaBar = "#176b50";

        let labelStatus = `<span class="status">Aman</span>`;

        if (pakai > batas) {
            warnaBar = "#dc2626";

            labelStatus =
                `<span class="status-danger">Melebihi Batas</span>`;

        } else if (persen >= 80) {
            warnaBar = "#d97706";

            labelStatus =
                `<span class="status-warn">Mendekati Batas</span>`;
        }

        wadah.innerHTML += `
            <div class="anggaran-item">
                <div class="anggaran-item-top">
                    <strong style="font-size:13px;">${kat}</strong>
                    ${labelStatus}
                </div>

                <div class="anggaran-item-sub">
                    <span>Terpakai: ${formatRupiah(pakai)}</span>
                    <span>Batas: ${formatRupiah(batas)}</span>
                </div>

                <div class="progress-track">
                    <div class="progress-fill"
                        style="width:${persen}%; background:${warnaBar};">
                    </div>
                </div>
            </div>
        `;
    }
}


/* ========================================================================= */
/*                         BAGIAN 11: HAPUS SEMUA DATA                       */
/* ========================================================================= */

async function hapusSemuaData() {
    if (
        confirm(
            "Yakin ingin menghapus seluruh data transaksi dari database MySQL?"
        )
    ) {
        await fetch(
            `${API_URL}?action=reset_all`,
            {
                method: "POST"
            }
        );

        transaksi = [];
        dataTransaksiTampil = [];

        alert("Seluruh data transaksi berhasil dihapus.");

        location.reload();
    }
}


/* ========================================================================= */
/*                         BAGIAN 12: FORM TRANSAKSI                         */
/* ========================================================================= */

let formTransaksi = document.getElementById("formTransaksi");

if (formTransaksi) {
    formTransaksi.addEventListener("submit", async function (event) {
        event.preventDefault();

        let dataBaru = {
            tanggal: document.getElementById("tanggal").value,
            keterangan: document.getElementById("keterangan").value,
            jenis: document.getElementById("jenis").value,
            kategori: document.getElementById("kategoriInput").value,
            nominal: Number(document.getElementById("nominal").value)
        };

        let res = await fetch(
            `${API_URL}?action=add_transaksi`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dataBaru)
            }
        );

        let hasil = await res.json();

        dataBaru.id = hasil.id;

        transaksi.unshift(dataBaru);

        renderTabelTransaksi(transaksi, true);

        formTransaksi.reset();

        document.getElementById("pesan").innerText =
            "Transaksi berhasil disimpan ke MySQL.";

        document.getElementById("infoSort").innerText = "";
    });
}


/* ========================================================================= */
/*                         BAGIAN 13: FORM ANGGARAN                          */
/* ========================================================================= */

let formAnggaran = document.getElementById("formAnggaran");

if (formAnggaran) {
    formAnggaran.addEventListener("submit", async function (event) {
        event.preventDefault();

        let kat = document.getElementById("kategoriAnggaran").value;

        let batas = Number(
            document.getElementById("batasAnggaran").value
        );

        await fetch(
            `${API_URL}?action=save_anggaran`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    kategori: kat,
                    batas: batas
                })
            }
        );

        anggaran[kat] = batas;

        renderAnggaran();

        formAnggaran.reset();

        document.getElementById("pesanAnggaran").innerText =
            "Batas anggaran untuk " + kat + " diperbarui.";
    });
}


/* ========================================================================= */
/*                         BAGIAN 14: FORM PROFIL                            */
/* ========================================================================= */

let formProfil = document.getElementById("formProfil");

if (formProfil) {
    formProfil.addEventListener("submit", async function (event) {
        event.preventDefault();

        profil.nama =
            document.getElementById("inputNamaProfil").value;

        profil.keterangan =
            document.getElementById("inputKetProfil").value;

        await fetch(
            `${API_URL}?action=save_profil`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(profil)
            }
        );

        renderProfil();

        document.getElementById("pesanProfil").innerText =
            "Informasi profil berhasil diperbarui.";
    });
}


/* ========================================================================= */
/*                         MENJALANKAN APLIKASI                              */
/* ========================================================================= */

muatDataDariServer();