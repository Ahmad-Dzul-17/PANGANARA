const form =
    document.getElementById("labelForm");

const resultArea =
    document.getElementById("resultArea");

const resetButton =
    document.getElementById("resetButton");

const checkButton =
    document.getElementById("checkButton");

const typeButtons =
    document.querySelectorAll(".type-button");

const productType =
    document.getElementById("product_type");

typeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        typeButtons.forEach((item) => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        productType.value =
            button.dataset.type;
    });
});

resetButton.addEventListener("click", () => {
    form.reset();

    productType.value = "food";

    typeButtons.forEach((button) => {
        button.classList.remove("active");

        if (button.dataset.type === "food") {
            button.classList.add("active");
        }
    });

    resultArea.innerHTML = `

        <div class="empty-result">

            <span class="result-number">
                01
            </span>

            <h2>
                Hasil analisis
            </h2>

            <p>
                Isi data nutrisi di sebelah kiri,
                lalu tekan <strong>Cek label</strong>.
            </p>

        </div>

    `;
});

form.addEventListener(
    "submit",
    async (event) => {
        event.preventDefault();

        checkButton.disabled = true;

        checkButton.textContent =
            "Menganalisis...";

        resultArea.innerHTML = `

            <div class="empty-result">

                <span class="result-number">
                    02
                </span>

                <h2>
                    Sedang menganalisis
                </h2>

                <p class="loading">
                    Menghitung kandungan nutrisi
                    dan meminta saran dari Panganara AI...
                </p>

            </div>

        `;

        const formData =
            new FormData(form);

        try {
            const response =
                await fetch(
                    "../auth/cek-label-process.php",
                    {
                        method: "POST",
                        body: formData
                    }
                );

            const data =
                await response.json();

            if (!data.success) {
                throw new Error(
                    data.message ||
                    "Analisis gagal."
                );
            }

            renderResult(data);
        } catch (error) {
            resultArea.innerHTML = `

                <div class="empty-result">

                    <span class="result-number">
                        ERROR
                    </span>

                    <h2>
                        Analisis gagal
                    </h2>

                    <p>
                        ${escapeHtml(error.message)}
                    </p>

                </div>

            `;
        }

        checkButton.disabled = false;

        checkButton.textContent =
            "Cek label";
    }
);

function renderResult(data) {
    const analysis =
        data.analysis;

    const daily =
        data.daily;

    let rows = "";

    analysis.forEach((item) => {
        rows += `

            <div class="analysis-row">

                <span class="analysis-name">
                    ${escapeHtml(item.name)}
                </span>

                <strong class="analysis-value">
                    ${escapeHtml(item.value)}
                </strong>

                <span class="status ${item.status}">

                    <span class="status-dot"></span>

                    ${escapeHtml(item.label)}

                </span>

            </div>

        `;
    });

    let dailyRows = "";

    daily.forEach((item) => {
        dailyRows += `

            <div class="daily-item">

                <div class="daily-head">

                    <span>
                        ${escapeHtml(item.name)}
                    </span>

                    <strong>
                        ${escapeHtml(item.text)}
                    </strong>

                </div>

                <div class="progress">

                    <div
                        class="progress-bar ${item.status}"
                        style="width: ${Math.min(item.percent, 100)}%"
                    ></div>

                </div>

            </div>

        `;
    });

    let personalRows = "";

    (data.personal || []).forEach((item) => {
        personalRows += `
            <div class="personal-note ${item.status}">
                ${escapeHtml(item.text)}
            </div>
        `;
    });

    const personalSection = personalRows
        ? `
            <section class="personal-section">
                <h3 class="section-title">
                    Catatan untuk kamu
                </h3>
                ${personalRows}
            </section>
        `
        : "";

    resultArea.innerHTML = `

        <div class="result-title">

            <span>
                HASIL ANALISIS
            </span>

            <h2>
                ${escapeHtml(data.product_name)}
            </h2>

        </div>

        <div class="analysis-list">

            ${rows}

        </div>

        <section class="daily-section">

            <h3 class="section-title">
                Perbandingan batas harian
            </h3>

            ${dailyRows}
            <p class="reference-note">
                ${escapeHtml(data.reference_note)}
            </p>
        </section>
        ${personalSection}

        <div class="ai-box">

            <span class="ai-label">
                SARAN PANGANARA AI
            </span>

            <p>
                ${escapeHtml(data.ai_advice)}
            </p>

        </div>

    `;
}

function escapeHtml(value) {
    const div =
        document.createElement("div");

    div.textContent =
        value ?? "";

    return div.innerHTML;
}

const profileButton =
    document.getElementById("profileButton");

const profileSidebar =
    document.getElementById("profileSidebar");

const closeSidebar =
    document.getElementById("closeSidebar");

const sidebarOverlay =
    document.getElementById("sidebarOverlay");

function openSidebar() {
    profileSidebar.classList.add("open");

    sidebarOverlay.classList.add("open");
}

function closeProfileSidebar() {
    profileSidebar.classList.remove("open");

    sidebarOverlay.classList.remove("open");
}

profileButton.addEventListener(
    "click",
    openSidebar
);

closeSidebar.addEventListener(
    "click",
    closeProfileSidebar
);

sidebarOverlay.addEventListener(
    "click",
    closeProfileSidebar
);
