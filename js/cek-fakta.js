const historyList =
    document.getElementById(
        "historyList"
    );

const messages =
    document.getElementById(
        "messages"
    );

const emptyState =
    document.getElementById(
        "emptyState"
    );

const factForm =
    document.getElementById(
        "factForm"
    );

const questionInput =
    document.getElementById(
        "questionInput"
    );

const sendButton =
    document.getElementById(
        "sendButton"
    );

const newChatButton =
    document.getElementById(
        "newChatButton"
    );

let currentSessionId =
    0;

async function loadHistory() {
    try {
        const response =
            await fetch(
                "../api/fact-check.php?action=history",
                {
                    cache: "no-store"
                }
            );

        const data =
            await response.json();

        if (
            !data.success
        ) {
            throw new Error(
                data.message
            );
        }

        renderHistory(
            data.sessions
        );
    } catch (error) {
        console.error(
            error
        );

        historyList.innerHTML =
            `<div class="history-empty">
                Riwayat belum dapat dimuat.
            </div>`;
    }
}

function renderHistory(
    sessions
) {
    historyList.innerHTML = "";

    if (
        !sessions ||
        sessions.length === 0
    ) {
        historyList.innerHTML =
            `<div class="history-empty">
                Belum ada riwayat cek fakta.
            </div>`;

        return;
    }

    sessions.forEach(
        (session) => {
            const button =
                document.createElement(
                    "button"
                );

            button.type =
                "button";

            button.className =
                "history-item";

            button.dataset.id =
                session.id;

            button.textContent =
                session.title;

            button.addEventListener(
                "click",
                () => {
                    loadConversation(
                        session.id
                    );
                }
            );

            historyList.appendChild(
                button
            );
        }
    );
}

async function loadConversation(
    sessionId
) {
    try {
        const response =
            await fetch(
                `../api/fact-check.php?action=conversation&session_id=${sessionId}`,
                {
                    cache: "no-store"
                }
            );

        const data =
            await response.json();

        if (
            !data.success
        ) {
            throw new Error(
                data.message
            );
        }

        currentSessionId =
            Number(
                sessionId
            );

        messages.innerHTML = "";

        emptyState.style.display =
            "none";

        data.messages.forEach(
            (message) => {
                if (
                    message.role === "user"
                ) {
                    addUserMessage(
                        message.message
                    );
                } else {
                    addAssistantMessage(
                        message.message,
                        message.verdict,
                        message.sources
                    );
                }
            }
        );

        scrollToBottom();

        highlightHistory(
            currentSessionId
        );
    } catch (error) {
        console.error(
            error
        );
    }
}

factForm.addEventListener(
    "submit",
    async (event) => {
        event.preventDefault();

        const question =
            questionInput.value.trim();

        if (
            question === ""
        ) {
            return;
        }

        addUserMessage(
            question
        );

        questionInput.value = "";

        resizeTextarea();

        emptyState.style.display =
            "none";

        const loading =
            addLoadingMessage();

        sendButton.disabled =
            true;

        questionInput.disabled =
            true;

        scrollToBottom();

        try {
            const response =
                await fetch(
                    "../api/fact-check.php",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify({
                                question:
                                    question,

                                session_id:
                                    currentSessionId
                            })
                    }
                );

            const rawResponse = await response.text();
            let data;

            try {
                data = JSON.parse(rawResponse);
            } catch (parseError) {
                console.error("Respons API bukan JSON:", rawResponse);
                throw new Error(
                    `Server Panganara mengembalikan respons yang tidak valid (HTTP ${response.status}). Periksa api/fact-check.php di XAMPP.`
                );
            }

            loading.remove();

            if (
                !response.ok ||
                !data.success
            ) {
                let errorMessage =
                    data.message
                    ||
                    "Panganara gagal memeriksa informasi ini.";

                addErrorMessage(errorMessage);

                return;
            }

            currentSessionId =
                Number(
                    data.session_id
                );

            addAssistantMessage(
                data.answer,
                data.verdict,
                data.sources
            );

            await loadHistory();

            highlightHistory(
                currentSessionId
            );

            scrollToBottom();
        } catch (error) {
            console.error(
                error
            );

            loading.remove();

            addErrorMessage(
                "Tidak dapat terhubung ke server Panganara."
            );
        } finally {
            sendButton.disabled =
                false;

            questionInput.disabled =
                false;

            questionInput.focus();
        }
    }
);

function addUserMessage(
    text
) {
    const wrapper =
        document.createElement(
            "div"
        );

    wrapper.className =
        "message user";

    const bubble =
        document.createElement(
            "div"
        );

    bubble.className =
        "user-bubble";

    bubble.textContent =
        text;

    wrapper.appendChild(
        bubble
    );

    messages.appendChild(
        wrapper
    );
}

function addAssistantMessage(
    answer,
    verdict,
    sources = []
) {
    const wrapper =
        document.createElement(
            "div"
        );

    wrapper.className =
        "message";

    const container =
        document.createElement(
            "div"
        );

    container.className =
        "assistant-message";

    const header =
        document.createElement(
            "div"
        );

    header.className =
        "assistant-header";

    header.innerHTML = `
        <div class="assistant-avatar">
            P
        </div>

        <div class="assistant-name">
            Panganara Cek Fakta
        </div>
    `;

    container.appendChild(
        header
    );

    const verdictBadge =
        document.createElement(
            "div"
        );

    const verdictClass =
        getVerdictClass(
            verdict
        );

    verdictBadge.className =
        `verdict ${verdictClass}`;

    verdictBadge.textContent =
        verdict;

    container.appendChild(
        verdictBadge
    );

    const answerContent =
        document.createElement(
            "div"
        );

    answerContent.className =
        "answer-content";

    answerContent.innerHTML =
        formatAnswer(
            removeVerdictLine(
                answer
            )
        );

    container.appendChild(
        answerContent
    );

    if (
        sources &&
        sources.length > 0
    ) {
        const sourceSection =
            document.createElement(
                "div"
            );

        sourceSection.className =
            "sources";

        const title =
            document.createElement(
                "div"
            );

        title.className =
            "sources-title";

        title.textContent =
            "Sumber pendukung";

        sourceSection.appendChild(
            title
        );

        const list =
            document.createElement(
                "div"
            );

        list.className =
            "source-list";

        sources.forEach(
            (source) => {
                const link =
                    document.createElement(
                        "a"
                    );

                link.className =
                    "source-link";

                link.href =
                    source.url;

                link.target =
                    "_blank";

                link.rel =
                    "noopener noreferrer";

                link.textContent =
                    source.title
                    || "Buka sumber";

                list.appendChild(
                    link
                );
            }
        );

        sourceSection.appendChild(
            list
        );

        container.appendChild(
            sourceSection
        );
    }

    wrapper.appendChild(
        container
    );

    messages.appendChild(
        wrapper
    );
}

function addLoadingMessage() {
    const wrapper =
        document.createElement(
            "div"
        );

    wrapper.className =
        "message";

    wrapper.innerHTML = `
        <div class="assistant-message">

            <div class="assistant-header">

                <div class="assistant-avatar">
                    P
                </div>

                <div class="assistant-name">
                    Panganara Cek Fakta
                </div>

            </div>

            <div class="typing">

                <span></span>
                <span></span>
                <span></span>

            </div>

        </div>
    `;

    messages.appendChild(
        wrapper
    );

    return wrapper;
}

function addErrorMessage(
    message
) {
    addAssistantMessage(
        `**Maaf.**\n\n${message}`,
        "BELUM CUKUP BUKTI",
        []
    );
}

function getVerdictClass(
    verdict
) {
    if (
        verdict === "FAKTA"
    ) {
        return "fakta";
    }

    if (
        verdict === "MITOS"
    ) {
        return "mitos";
    }

    if (
        verdict === "DI LUAR BATAS"
    ) {
        return "diluar";
    }

    return "belum";
}

function removeVerdictLine(
    text
) {
    return text.replace(
        /^\s*VERDICT:\s*(FAKTA|MITOS|BELUM CUKUP BUKTI|DI LUAR BATAS)\s*/i,
        ""
    );
}

function formatAnswer(
    text
) {
    let safe =
        escapeHtml(
            text
        );

    safe =
        safe.replace(
            /\*\*(Klaim|Penjelasan|Mengapa|Kesimpulan)\*\*/gi,
            "<h3>$1</h3>"
        );

    safe =
        safe.replace(
            /\*\*(.*?)\*\*/g,
            "<strong>$1</strong>"
        );

    safe =
        safe.replace(
            /^\s*[-•]\s+(.*)$/gm,
            "<li>$1</li>"
        );

    safe =
        safe.replace(
            /(<li>.*<\/li>\s*)+/gs,
            "<ul>$&</ul>"
        );

    safe =
        safe.replace(
            /\n{2,}/g,
            "</p><p>"
        );

    safe =
        "<p>" +
        safe +
        "</p>";

    safe =
        safe.replace(
            /<p>\s*<\/p>/g,
            ""
        );

    return safe;
}

function escapeHtml(
    text
) {
    const div =
        document.createElement(
            "div"
        );

    div.textContent =
        text;

    return div.innerHTML;
}

newChatButton.addEventListener(
    "click",
    () => {
        currentSessionId =
            0;

        messages.innerHTML = "";

        emptyState.style.display =
            "";

        questionInput.value = "";

        highlightHistory(
            0
        );

        questionInput.focus();
    }
);

document
    .querySelectorAll(
        ".example-questions button"
    )
    .forEach(
        (button) => {
            button.addEventListener(
                "click",
                () => {
                    questionInput.value =
                        button.dataset.question;

                    resizeTextarea();

                    questionInput.focus();
                }
            );
        }
    );

questionInput.addEventListener(
    "input",
    resizeTextarea
);

function resizeTextarea() {
    questionInput.style.height =
        "auto";

    questionInput.style.height =
        Math.min(
            questionInput.scrollHeight,
            130
        )
        + "px";
}

questionInput.addEventListener(
    "keydown",
    (event) => {
        if (
            event.key === "Enter" &&
            !event.shiftKey
        ) {
            event.preventDefault();

            factForm.requestSubmit();
        }
    }
);

function scrollToBottom() {
    messages.scrollTo({
        top:
            messages.scrollHeight,

        behavior:
            "smooth"
    });
}

function highlightHistory(
    sessionId
) {
    document
        .querySelectorAll(
            ".history-item"
        )
        .forEach(
            (item) => {
                item.classList.toggle(
                    "active",
                    Number(
                        item.dataset.id
                    ) === Number(
                        sessionId
                    )
                );
            }
        );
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

profileButton.addEventListener(
    "click",
    () => {
        profileSidebar.classList.add(
            "open"
        );

        sidebarOverlay.classList.add(
            "open"
        );
    }
);

closeSidebar.addEventListener(
    "click",
    closeProfile
);

sidebarOverlay.addEventListener(
    "click",
    closeProfile
);

function closeProfile() {
    profileSidebar.classList.remove(
        "open"
    );

    sidebarOverlay.classList.remove(
        "open"
    );
}

loadHistory();
