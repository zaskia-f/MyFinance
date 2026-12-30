
<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// KONEKSI DATABASE XAMPP
$host = "localhost";
$user = "root";
$pass = "";
$db = "db_myfinance";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode([
        "error" => "Koneksi database gagal: " . $conn->connect_error
    ]);
    exit;
}

$conn->set_charset("utf8mb4");

$action = $_GET["action"] ?? "";
$method = $_SERVER["REQUEST_METHOD"];

// MENGAMBIL SEMUA DATA
if ($action === "get_all" && $method === "GET") {
    $transaksi = [];

    $resTrans = $conn->query(
        "SELECT id, tanggal, keterangan, jenis, kategori, nominal
         FROM transaksi
         ORDER BY id DESC"
    );

    while ($row = $resTrans->fetch_assoc()) {
        $row["id"] = (int) $row["id"];
        $row["nominal"] = (int) $row["nominal"];
        $transaksi[] = $row;
    }

    $anggaran = [];

    $resAng = $conn->query(
        "SELECT kategori, batas FROM anggaran"
    );

    while ($row = $resAng->fetch_assoc()) {
        $anggaran[$row["kategori"]] = (int) $row["batas"];
    }

    $resProf = $conn->query(
        "SELECT nama, keterangan FROM profil WHERE id = 1"
    );

    $profil = $resProf->fetch_assoc() ?: [
        "nama" => "Kelompok 2",
        "keterangan" => "Mahasiswa Teknik Informatika"
    ];

    echo json_encode([
        "transaksi" => $transaksi,
        "anggaran" => $anggaran,
        "profil" => $profil
    ]);

    exit;
}

// MENGAMBIL DATA DARI JSON
$input = json_decode(file_get_contents("php://input"), true) ?? [];

// MENAMBAHKAN TRANSAKSI
if ($action === "add_transaksi" && $method === "POST") {
    $stmt = $conn->prepare(
        "INSERT INTO transaksi
        (tanggal, keterangan, jenis, kategori, nominal)
        VALUES (?, ?, ?, ?, ?)"
    );

    $stmt->bind_param(
        "ssssi",
        $input["tanggal"],
        $input["keterangan"],
        $input["jenis"],
        $input["kategori"],
        $input["nominal"]
    );

    $stmt->execute();

    echo json_encode([
        "id" => $stmt->insert_id,
        "status" => "ok"
    ]);

    exit;
}

// MENGHAPUS TRANSAKSI
if ($action === "delete_transaksi" && $method === "POST") {
    $id = (int) $input["id"];

    $stmt = $conn->prepare(
        "DELETE FROM transaksi WHERE id = ?"
    );

    $stmt->bind_param("i", $id);
    $stmt->execute();

    echo json_encode([
        "status" => "ok"
    ]);

    exit;
}

// MENYIMPAN ANGGARAN
if ($action === "save_anggaran" && $method === "POST") {
    $stmt = $conn->prepare(
        "INSERT INTO anggaran (kategori, batas)
         VALUES (?, ?)
         ON DUPLICATE KEY UPDATE batas = VALUES(batas)"
    );

    $stmt->bind_param(
        "si",
        $input["kategori"],
        $input["batas"]
    );

    $stmt->execute();

    echo json_encode([
        "status" => "ok"
    ]);

    exit;
}

// MENYIMPAN PROFIL
if ($action === "save_profil" && $method === "POST") {
    $stmt = $conn->prepare(
        "UPDATE profil
         SET nama = ?, keterangan = ?
         WHERE id = 1"
    );

    $stmt->bind_param(
        "ss",
        $input["nama"],
        $input["keterangan"]
    );

    $stmt->execute();

    echo json_encode([
        "status" => "ok"
    ]);

    exit;
}

// RESET SEMUA TRANSAKSI
if ($action === "reset_all" && $method === "POST") {
    $conn->query("TRUNCATE TABLE transaksi");

    echo json_encode([
        "status" => "ok"
    ]);

    exit;
}

// JIKA AKSI TIDAK DITEMUKAN
echo json_encode([
    "error" => "Aksi tidak valid"
]);

$conn->close();
