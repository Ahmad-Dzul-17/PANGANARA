<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

require_once "../config/database.php";

$token = $_GET["token"] ?? "";

if ($token === "") {
    die("Token verifikasi tidak ditemukan.");
}

$stmt = $pdo->prepare(
    "SELECT *
     FROM users
     WHERE verification_token = ?
     LIMIT 1"
);

$stmt->execute([$token]);

$user = $stmt->fetch();

if (!$user) {
    die("Link verifikasi tidak valid atau sudah digunakan.");
}

if (
    $user["verification_expires_at"] === null ||
    strtotime($user["verification_expires_at"]) < time()
) {
    die(
        "Link verifikasi sudah kedaluwarsa. " .
        "Silakan buat permintaan verifikasi baru."
    );
}

$stmt = $pdo->prepare(
    "UPDATE users
     SET
        email_verified_at = NOW(),
        verification_token = NULL,
        verification_expires_at = NULL
     WHERE id = ?"
);

$stmt->execute([
    $user["id"]
]);

?>

<!DOCTYPE html>

<html lang="id">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0">

    <title>
        Email Terverifikasi | Panganara
    </title>

</head>

<body style="
    margin: 0;
    padding: 0;

    min-height: 100vh;

    display: flex;
    align-items: center;
    justify-content: center;

    background: #f8f3e8;

    font-family: Arial, sans-serif;

    color: #24302b;
">

    <main style="
        width: 90%;
        max-width: 500px;

        padding: 45px;

        background: #fffdf8;

        border: 1px solid #e4ddd1;

        border-radius: 14px;

        text-align: center;

        box-shadow:
            0 15px 45px rgba(56, 48, 36, 0.07);
    ">

        <div style="
            font-size: 48px;
            margin-bottom: 20px;
        ">
            ✓
        </div>

        <h1>
            Email berhasil diverifikasi!
        </h1>

        <p style="
            color: #686b65;
            line-height: 1.7;
        ">

            Halo
            <strong>
                <?= htmlspecialchars($user["name"]) ?>
            </strong>,

            akun Panganara kamu sudah aktif.

        </p>

        <a
            href="login.php"
            style="
                display: inline-block;

                margin-top: 20px;

                padding: 13px 25px;

                background: #8b6848;

                color: white;

                text-decoration: none;

                border-radius: 7px;

                font-weight: 600;
            "
        >
            Masuk ke Panganara
        </a>

    </main>

</body>

</html>
