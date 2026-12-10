const typewriterElements =
    document.querySelectorAll(
        ".typewriter"
    );

function typeText(
    element,
    delay
) {
    const originalText =
        element.textContent.trim();

    element.textContent =
        "";

    element.classList.add(
        "active"
    );

    setTimeout(() => {
        let index = 0;

        element.classList.add(
            "typewriter-cursor"
        );

        function typing() {
            if (
                index <
                originalText.length
            ) {
                element.textContent +=
                    originalText.charAt(index);

                index++;

                setTimeout(
                    typing,
                    45
                );
            } else {
                element.classList.remove(
                    "typewriter-cursor"
                );
            }
        }

        typing();
    }, delay);
}

typewriterElements.forEach(
    (element) => {
        const delay =
            Number(
                element.dataset.delay
            );

        typeText(
            element,
            delay
        );
    }
);

const sections =
    document.querySelectorAll(
        ".reveal-section"
    );

const observer =
    new IntersectionObserver(
        (entries) => {
            entries.forEach(
                (entry) => {
                    if (
                        entry.isIntersecting
                    ) {
                        entry.target.classList.add(
                            "show"
                        );
                    } else {
                        entry.target.classList.remove(
                            "show"
                        );
                    }
                }
            );
        },

        {
            threshold: 0.15
        }
    );

sections.forEach(
    (section) => {
        observer.observe(
            section
        );
    }
);

const demoProduct =
    document.getElementById(
        "demo-product"
    );

const demoEnergy =
    document.getElementById(
        "demo-energy"
    );

const demoSugar =
    document.getElementById(
        "demo-sugar"
    );

const demoFat =
    document.getElementById(
        "demo-fat"
    );

const demoSodium =
    document.getElementById(
        "demo-sodium"
    );

const demoComposition =
    document.getElementById(
        "demo-composition"
    );

const demoButton =
    document.getElementById(
        "demo-button"
    );

const demoLoading =
    document.getElementById(
        "demo-loading"
    );

const demoResult =
    document.getElementById(
        "demo-result"
    );

const demoData = {
    product:
        "Sereal Cokelat",

    energy:
        "180",

    sugar:
        "18",

    fat:
        "6",

    sodium:
        "420",

    composition:
        "Sereal, gula, kakao, susu bubuk, garam."
};

function delay(
    time
) {
    return new Promise(
        (resolve) => {
            setTimeout(
                resolve,
                time
            );
        }
    );
}

function typeDemoText(
    element,
    text,
    speed = 55
) {
    return new Promise(
        (resolve) => {
            element.textContent =
                "";

            element.classList.add(
                "typing"
            );

            let index = 0;

            function write() {
                if (
                    index <
                    text.length
                ) {
                    element.textContent +=
                        text.charAt(index);

                    index++;

                    setTimeout(
                        write,
                        speed
                    );
                } else {
                    element.classList.remove(
                        "typing"
                    );

                    resolve();
                }
            }

            write();
        }
    );
}

function resetDemo() {
    demoProduct.textContent =
        "";

    demoEnergy.textContent =
        "";

    demoSugar.textContent =
        "";

    demoFat.textContent =
        "";

    demoSodium.textContent =
        "";

    demoComposition.textContent =
        "";

    demoButton.style.display =
        "flex";

    demoLoading.classList.remove(
        "active"
    );

    demoResult.classList.remove(
        "active"
    );
}

async function runDemo() {
    resetDemo();

    await delay(
        500
    );

    await typeDemoText(
        demoProduct,
        demoData.product
    );

    await delay(
        150
    );

    await typeDemoText(
        demoEnergy,
        demoData.energy,
        90
    );

    await delay(
        120
    );

    await typeDemoText(
        demoSugar,
        demoData.sugar,
        90
    );

    await delay(
        120
    );

    await typeDemoText(
        demoFat,
        demoData.fat,
        90
    );

    await delay(
        120
    );

    await typeDemoText(
        demoSodium,
        demoData.sodium,
        90
    );

    await delay(
        150
    );

    await typeDemoText(
        demoComposition,
        demoData.composition,
        25
    );

    await delay(
        500
    );

    demoButton.style.display =
        "none";

    demoLoading.classList.add(
        "active"
    );

    await delay(
        1300
    );

    demoLoading.classList.remove(
        "active"
    );

    demoResult.classList.add(
        "active"
    );

    await delay(
        4000
    );

    runDemo();
}

const cekLabelSection =
    document.querySelector(
        ".cek-label-section"
    );

if (
    cekLabelSection
) {
    const demoObserver =
        new IntersectionObserver(
            (entries) => {
                entries.forEach(
                    (entry) => {
                        if (
                            entry.isIntersecting
                        ) {
                            runDemo();

                            demoObserver.disconnect();
                        }
                    }
                );
            },

            {
                threshold: 0.2
            }
        );

    demoObserver.observe(
        cekLabelSection
    );
}

const factQuestion =
    document.getElementById(
        "fact-question"
    );

const factThinking =
    document.getElementById(
        "fact-thinking"
    );

const factAnswer =
    document.getElementById(
        "fact-answer"
    );

const factQuestionText =
    "Benarkah minum air putih membantu menjaga tubuh tetap terhidrasi?";

async function runFactDemo() {
    if (
        !factQuestion ||
        !factThinking ||
        !factAnswer
    ) {
        return;
    }

    factQuestion.textContent =
        "";

    factQuestion.classList.add(
        "typing"
    );

    factAnswer.classList.remove(
        "active"
    );

    factThinking.classList.remove(
        "active"
    );

    for (
        let i = 0;
        i < factQuestionText.length;
        i++
    ) {
        factQuestion.textContent +=
            factQuestionText.charAt(i);

        await delay(35);
    }

    factQuestion.classList.remove(
        "typing"
    );

    await delay(
        500
    );

    factThinking.classList.add(
        "active"
    );

    await delay(
        1600
    );

    factThinking.classList.remove(
        "active"
    );

    factAnswer.classList.add(
        "active"
    );

    await delay(
        5000
    );

    runFactDemo();
}

const factSection =
    document.querySelector(
        ".cek-fakta-section"
    );

if (
    factSection
) {
    const factObserver =
        new IntersectionObserver(
            (entries) => {
                entries.forEach(
                    (entry) => {
                        if (
                            entry.isIntersecting
                        ) {
                            runFactDemo();

                            factObserver.disconnect();
                        }
                    }
                );
            },

            {
                threshold: 0.25
            }
        );

    factObserver.observe(
        factSection
    );
}

const newsSection =
    document.querySelector(
        ".news-section"
    );

const newsCards =
    document.querySelectorAll(
        ".news-card"
    );

function showNewsCards() {
    newsCards.forEach(
        (card, index) => {
            setTimeout(
                () => {
                    card.classList.add(
                        "news-show"
                    );
                },
                index * 100
            );
        }
    );
}

function resetNewsCards() {
    newsCards.forEach(
        (card) => {
            card.classList.remove(
                "news-show"
            );
        }
    );
}

if (
    newsSection
) {
    const newsObserver =
        new IntersectionObserver(
            (entries) => {
                entries.forEach(
                    (entry) => {
                        if (
                            entry.isIntersecting
                        ) {
                            resetNewsCards();

                            setTimeout(
                                showNewsCards,
                                150
                            );
                        }
                    }
                );
            },

            {
                threshold: 0.15
            }
        );

    newsObserver.observe(
        newsSection
    );
}

newsCards.forEach(
    (card) => {
        card.addEventListener(
            "click",
            () => {
                card.style.transform =
                    "translateY(-4px)";

                setTimeout(
                    () => {
                        card.style.transform =
                            "";
                    },
                    250
                );
            }
        );
    }
);
