const form = document.getElementById("personalForm");
const saveButton = document.getElementById("saveButton");
const saveStatus = document.getElementById("saveStatus");

const listCards = document.querySelectorAll("[data-field]");
const goalCard = document.querySelector("[data-goal]");

function splitExtra(value) {
    return value.split(",").map((item) => item.trim()).filter(Boolean);
}

function fillProfile(profile) {
    listCards.forEach((card) => {
        const items = profile[card.dataset.field] || [];
        const chips = card.querySelectorAll(".chip");
        const known = [];

        chips.forEach((chip) => {
            const selected = items.some(
                (item) => item.toLowerCase() === chip.dataset.value.toLowerCase()
            );

            chip.classList.toggle("selected", selected);

            if (selected) {
                known.push(chip.dataset.value.toLowerCase());
            }
        });

        card.querySelector(".extra-input").value = items
            .filter((item) => !known.includes(item.toLowerCase()))
            .join(", ");
    });

    goalCard.querySelectorAll(".chip").forEach((chip) => {
        chip.classList.toggle("selected", chip.dataset.value === profile.goal);
    });
}

function collectProfile() {
    const profile = {};

    listCards.forEach((card) => {
        const selected = [...card.querySelectorAll(".chip.selected")].map(
            (chip) => chip.dataset.value
        );

        profile[card.dataset.field] = selected.concat(
            splitExtra(card.querySelector(".extra-input").value)
        );
    });

    const goal = goalCard.querySelector(".chip.selected");
    profile.goal = goal ? goal.dataset.value : "";

    return profile;
}

function setStatus(message, type) {
    saveStatus.textContent = message;
    saveStatus.className = "save-status " + type;
}

listCards.forEach((card) => {
    card.querySelectorAll(".chip").forEach((chip) => {
        chip.addEventListener("click", () => chip.classList.toggle("selected"));
    });
});

goalCard.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
        const wasSelected = chip.classList.contains("selected");

        goalCard.querySelectorAll(".chip").forEach((item) => item.classList.remove("selected"));

        if (!wasSelected) {
            chip.classList.add("selected");
        }
    });
});

async function loadProfile() {
    try {
        const response = await fetch("../api/personalization.php");
        const data = await response.json();

        if (data.success) {
            fillProfile(data.profile);
        }
    } catch (error) {
        setStatus("Personalisasi belum dapat dimuat.", "error");
    }
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    saveButton.disabled = true;
    setStatus("", "");

    try {
        const response = await fetch("../api/personalization.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(collectProfile())
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Gagal menyimpan personalisasi.");
        }

        fillProfile(data.profile);
        setStatus("Tersimpan.", "ok");
    } catch (error) {
        setStatus(error.message, "error");
    } finally {
        saveButton.disabled = false;
    }
});

const profileButton = document.getElementById("profileButton");
const profileSidebar = document.getElementById("profileSidebar");
const closeSidebar = document.getElementById("closeSidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function toggleSidebar(open) {
    profileSidebar.classList.toggle("open", open);
    sidebarOverlay.classList.toggle("open", open);
}

profileButton.addEventListener("click", () => toggleSidebar(true));
closeSidebar.addEventListener("click", () => toggleSidebar(false));
sidebarOverlay.addEventListener("click", () => toggleSidebar(false));

loadProfile();
