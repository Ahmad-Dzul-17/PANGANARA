const newsGrid =
    document.getElementById(
        "newsGrid"
    );

const newsLoading =
    document.getElementById(
        "newsLoading"
    );

const newsError =
    document.getElementById(
        "newsError"
    );

const retryButton =
    document.getElementById(
        "retryButton"
    );

const updateInfo =
    document.getElementById(
        "updateInfo"
    );

async function loadNews() {
    newsLoading.style.display =
        "flex";

    newsError.classList.remove(
        "show"
    );

    newsGrid.innerHTML = "";

    try {
        const response =
            await fetch(
                "../api/news.php",
                {
                    cache: "no-store"
                }
            );

        if (!response.ok) {
            throw new Error(
                "API berita gagal diakses."
            );
        }

        const data =
            await response.json();

        if (
            !data.success ||
            !Array.isArray(data.news)
        ) {
            throw new Error(
                "Data berita tidak valid."
            );
        }

        newsLoading.style.display =
            "none";

        renderNews(
            data.news
        );

        updateInfo.textContent =
            `${data.total} berita terbaru · diperbarui ${formatDateTime(data.updated_at)}`;
    } catch (error) {
        console.error(
            error
        );

        newsLoading.style.display =
            "none";

        newsError.classList.add(
            "show"
        );

        updateInfo.textContent =
            "Gagal memperbarui berita.";
    }
}

function renderNews(newsList) {
    if (
        newsList.length === 0
    ) {
        newsError.classList.add(
            "show"
        );

        return;
    }

    newsList.forEach(
        (news) => {
            const card =
                document.createElement(
                    "a"
                );

            card.className =
                "news-card";

            card.href =
                news.url;

            card.target =
                "_blank";

            card.rel =
                "noopener noreferrer";

            const imageWrapper =
                document.createElement(
                    "div"
                );

            imageWrapper.className =
                "news-image-wrapper";

            const image =
                document.createElement(
                    "img"
                );

            image.className =
                "news-image";

            image.alt =
                news.title;

            image.loading =
                "lazy";

            if (
                news.image &&
                news.image.trim() !== ""
            ) {
                image.src =
                    news.image;
            } else {
                image.src =
                    createPlaceholder();
            }

            image.onerror =
                function () {
                    this.src =
                        createPlaceholder();
                };

            imageWrapper.appendChild(
                image
            );

            const source =
                document.createElement(
                    "span"
                );

            source.className =
                "news-source";

            source.textContent =
                news.source;

            const title =
                document.createElement(
                    "h2"
                );

            title.className =
                "news-title";

            title.textContent =
                news.title;

            const date =
                document.createElement(
                    "span"
                );

            date.className =
                "news-date";

            date.textContent =
                formatDate(
                    news.published
                );

            card.appendChild(
                imageWrapper
            );

            card.appendChild(
                source
            );

            card.appendChild(
                title
            );

            card.appendChild(
                date
            );

            newsGrid.appendChild(
                card
            );
        }
    );
}

function formatDate(
    dateString
) {
    const date =
        new Date(
            dateString.replace(
                " ",
                "T"
            )
        );

    if (
        Number.isNaN(
            date.getTime()
        )
    ) {
        return "";
    }

    return date.toLocaleDateString(
        "id-ID",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );
}

function formatDateTime(
    dateString
) {
    const date =
        new Date(
            dateString.replace(
                " ",
                "T"
            )
        );

    if (
        Number.isNaN(
            date.getTime()
        )
    ) {
        return "";
    }

    return date.toLocaleTimeString(
        "id-ID",
        {
            hour: "2-digit",
            minute: "2-digit"
        }
    );
}

function createPlaceholder() {
    return `
        data:image/svg+xml;charset=UTF-8,
        ${encodeURIComponent(`
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="800"
                height="450"
                viewBox="0 0 800 450"
            >

                <rect
                    width="800"
                    height="450"
                    fill="#e7e0d3"
                />

                <text
                    x="400"
                    y="225"
                    text-anchor="middle"
                    dominant-baseline="middle"
                    fill="#8b6848"
                    font-family="Arial"
                    font-size="28"
                    font-weight="bold"
                >
                    Panganara
                </text>

            </svg>
        `)}
    `;
}

const profileButton =
    document.getElementById(
        "profileButton"
    );

const profileSidebar =
    document.getElementById(
        "profileSidebar"
    );

const closeSidebar =
    document.getElementById(
        "closeSidebar"
    );

const sidebarOverlay =
    document.getElementById(
        "sidebarOverlay"
    );

function openSidebar() {
    profileSidebar.classList.add(
        "open"
    );

    sidebarOverlay.classList.add(
        "open"
    );
}

function closeProfileSidebar() {
    profileSidebar.classList.remove(
        "open"
    );

    sidebarOverlay.classList.remove(
        "open"
    );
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

retryButton.addEventListener(
    "click",
    loadNews
);

loadNews();
