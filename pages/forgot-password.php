<?php

session_start();

?>

<!DOCTYPE html>

<html lang="id">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0">

    <title>
        Lupa Password | Panganara
    </title>

    <link
        rel="stylesheet"
        href="../css/login.css">

</head>

<body>

    <a
        href="login.php"
        class="back-button"
    >
        ← Kembali
    </a>

    <div class="login-brand">
        Panganara.
    </div>

    <main class="login-page">

        <section class="login-container">

            <div class="login-intro">

                <p class="login-label">
                    PEMULIHAN AKUN
                </p>

                <h1>

                    Lupa
                    <br>
                    password?

                </h1>

                <p class="login-description">

                    Masukkan email yang kamu gunakan
                    untuk membuat akun Panganara.
                    Kami akan mengirimkan link untuk
                    membuat password baru.

                </p>

            </div>

            <div class="login-card">

                <form
                    action="../auth/forgot-password-process.php"
                    method="POST"
                >

                    <div class="form-group">

                        <label for="email">
                            Email
                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="nama@email.com"
                            autocomplete="email"
                            required>

                    </div>

                    <button
                        type="submit"
                        class="submit-button"
                    >

                        Kirim Link Reset

                    </button>

                    <div class="account-links">

                        <a href="login.php">
                            Kembali ke Login
                        </a>

                    </div>

                </form>

            </div>

        </section>

    </main>

</body>

</html>
