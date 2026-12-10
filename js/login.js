const toggleButtons =
    document.querySelectorAll(".toggle-password");

toggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const targetId =
            button.dataset.target;

        const passwordInput =
            document.getElementById(targetId);

        if (!passwordInput) {
            return;
        }

        if (
            passwordInput.type === "password"
        ) {
            passwordInput.type = "text";

            button.setAttribute(
                "aria-label",
                "Sembunyikan kata sandi"
            );
        } else {
            passwordInput.type = "password";

            button.setAttribute(
                "aria-label",
                "Tampilkan kata sandi"
            );
        }
    });
});

const passwordInputs =
    document.querySelectorAll(
        ".password-strength-input"
    );

passwordInputs.forEach((input) => {
    input.addEventListener(
        "input",
        () => {
            updatePasswordStrength(
                input
            );
        }
    );
});

function updatePasswordStrength(input) {
    const wrapper =
        input.closest(
            ".password-strength-wrapper"
        );

    if (!wrapper) {
        return;
    }

    const bars =
        wrapper.querySelectorAll(
            ".strength-bar"
        );

    const text =
        wrapper.querySelector(
            ".strength-text"
        );

    const password =
        input.value;

    let score = 0;

    if (password.length >= 8) {
        score++;
    }

    if (/[a-z]/.test(password)) {
        score++;
    }

    if (/[A-Z]/.test(password)) {
        score++;
    }

    if (/[0-9!@#$%^&*(),.?":{}|<>_\-]/.test(password)) {
        score++;
    }

    bars.forEach((bar) => {
        bar.classList.remove(
            "active",
            "weak",
            "medium",
            "strong"
        );
    });

    if (password.length === 0) {
        text.textContent =
            "Minimal 8 karakter";

        return;
    }

    if (score <= 1) {
        bars[0].classList.add(
            "active",
            "weak"
        );

        text.textContent =
            "Lemah";

        return;
    }

    if (score <= 3) {
        bars.forEach((bar, index) => {
            if (index < score) {
                bar.classList.add(
                    "active",
                    "medium"
                );
            }
        });

        text.textContent =
            "Sedang";

        return;
    }

    bars.forEach((bar) => {
        bar.classList.add(
            "active",
            "strong"
        );
    });

    text.textContent =
        "Kuat";
}
