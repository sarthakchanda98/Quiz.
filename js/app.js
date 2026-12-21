
document.addEventListener("DOMContentLoaded", () => {

    /* ========================================
       TYPEWRITER EFFECT
    ======================================== */

    const typedWord = document.getElementById("typed-word");

    if (typedWord) {
        const words = [
            "sports", "movies", "technology", "gaming",
            "science", "history", "music", "geography"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        const typingSpeed = 100;
        const deletingSpeed = 55;
        const pauseAfterTyping = 1400;
        const pauseAfterDeleting = 350;

        typedWord.textContent = "";

        function typeEffect() {
            const currentWord = words[wordIndex];

            if (!deleting) {
                charIndex++;
                typedWord.textContent = currentWord.substring(0, charIndex);

                if (charIndex >= currentWord.length) {
                    deleting = true;
                    setTimeout(typeEffect, pauseAfterTyping);
                    return;
                }

                setTimeout(typeEffect, typingSpeed);
            } else {
                charIndex--;
                typedWord.textContent = currentWord.substring(0, charIndex);

                if (charIndex <= 0) {
                    charIndex = 0;
                    deleting = false;
                    wordIndex = (wordIndex + 1) % words.length;

                    setTimeout(typeEffect, pauseAfterDeleting);
                    return;
                }

                setTimeout(typeEffect, deletingSpeed);
            }
        }

        typeEffect();
    }


    /* ========================================
       GENRE CAROUSEL
    ======================================== */

    const carousel = document.getElementById("genreCarousel");
    const prevButton = document.getElementById("genrePrev");
    const nextButton = document.getElementById("genreNext");
    const pageLabel = document.getElementById("genrePage");
    const totalPagesLabel = document.getElementById("genreTotalPages");
    const progressBar = document.getElementById("genreProgressBar");

    const searchInput = document.getElementById("genreSearch");
    const noGenres = document.getElementById("noGenres");

    let carouselPage = 0;
    let scrollTimeout;
    let resizeFrame;

    function getVisibleCards() {
        if (!carousel) return [];

        return Array.from(carousel.querySelectorAll(".genre-card"))
            .filter(card => getComputedStyle(card).display !== "none");
    }

    function getCardsPerPage() {
        const cards = getVisibleCards();

        if (!cards.length) return 1;

        const firstCard = cards[0];
        const cardWidth = firstCard.getBoundingClientRect().width;

        const carouselStyle = getComputedStyle(carousel);

        const gap =
            parseFloat(carouselStyle.columnGap) ||
            parseFloat(carouselStyle.gap) ||
            0;

        if (!cardWidth) return 1;

        return Math.max(
            1,
            Math.floor(
                (carousel.clientWidth + gap) / (cardWidth + gap) + 0.001
            )
        );
    }

    function getTotalPages() {
        const cards = getVisibleCards();

        if (!cards.length) return 1;

        return Math.ceil(cards.length / getCardsPerPage());
    }

    function getCurrentPage() {
        const cards = getVisibleCards();

        if (!cards.length) return 0;

        const carouselLeft = carousel.getBoundingClientRect().left;

        let closestIndex = 0;
        let smallestDistance = Infinity;

        cards.forEach((card, index) => {
            const distance = Math.abs(
                card.getBoundingClientRect().left - carouselLeft
            );

            if (distance < smallestDistance) {
                smallestDistance = distance;
                closestIndex = index;
            }
        });

        return Math.floor(closestIndex / getCardsPerPage());
    }

    function updateCarouselControls() {
        if (!carousel || !prevButton || !nextButton) return;

        const cards = getVisibleCards();
        const totalPages = getTotalPages();

        if (!cards.length) {
            carouselPage = 0;

            if (pageLabel) pageLabel.textContent = "01";
            if (totalPagesLabel) totalPagesLabel.textContent = "01";
            if (progressBar) progressBar.style.width = "100%";

            prevButton.disabled = true;
            nextButton.disabled = true;
            return;
        }

        carouselPage = Math.max(
            0,
            Math.min(getCurrentPage(), totalPages - 1)
        );

        if (pageLabel) {
            pageLabel.textContent = String(carouselPage + 1).padStart(2, "0");
        }

        if (totalPagesLabel) {
            totalPagesLabel.textContent = String(totalPages).padStart(2, "0");
        }

        if (progressBar) {
            progressBar.style.width =
                `${((carouselPage + 1) / totalPages) * 100}%`;
        }

        prevButton.disabled = carouselPage === 0;
        nextButton.disabled = carouselPage >= totalPages - 1;
    }

    function goToPage(page) {
        const cards = getVisibleCards();

        if (!cards.length) return;

        const cardsPerPage = getCardsPerPage();
        const totalPages = getTotalPages();

        page = Math.max(0, Math.min(page, totalPages - 1));

        const targetCard = cards[page * cardsPerPage];

        if (!targetCard) return;

        const carouselRect = carousel.getBoundingClientRect();
        const cardRect = targetCard.getBoundingClientRect();

        const targetPosition =
            carousel.scrollLeft + cardRect.left - carouselRect.left;

        carouselPage = page;

        carousel.scrollTo({
            left: targetPosition,
            behavior: "smooth"
        });

        updateCarouselControls();
    }

    if (prevButton) {
        prevButton.addEventListener("click", () => {
            goToPage(carouselPage - 1);
        });
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            goToPage(carouselPage + 1);
        });
    }

    if (carousel) {
        carousel.addEventListener("scroll", () => {
            clearTimeout(scrollTimeout);

            scrollTimeout = setTimeout(updateCarouselControls, 120);
        });
    }

    window.addEventListener("resize", () => {
        cancelAnimationFrame(resizeFrame);

        resizeFrame = requestAnimationFrame(updateCarouselControls);
    });


    /* ========================================
       GENRE SEARCH
    ======================================== */

    function filterGenres() {
        if (!carousel || !searchInput) return;

        const query = searchInput.value.trim().toLowerCase();

        const cards = Array.from(
            carousel.querySelectorAll(".genre-card")
        );

        let visibleCount = 0;

        cards.forEach(card => {
            const genreName = (card.dataset.genre || "").toLowerCase();

            const descriptionElement = card.querySelector("p");

            const description = descriptionElement
                ? descriptionElement.textContent.toLowerCase()
                : "";

            const matches =
                genreName.includes(query) ||
                description.includes(query);

            card.style.display = matches ? "" : "none";

            if (matches) visibleCount++;
        });

        if (noGenres) {
            noGenres.hidden = visibleCount !== 0;
        }

        carousel.scrollLeft = 0;
        carouselPage = 0;

        requestAnimationFrame(updateCarouselControls);
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterGenres);
    }

    requestAnimationFrame(updateCarouselControls);


    /* ========================================
       QUIZ VIEW ELEMENTS
    ======================================== */

    const homeView = document.getElementById("homeView");
    const quizApp = document.getElementById("quizApp");

    const views = {
        difficulty: document.getElementById("difficultyView"),
        instructions: document.getElementById("instructionsView"),
        quiz: document.getElementById("quizView"),
        results: document.getElementById("resultsView")
    };

    let selectedGenre = "";
    let selectedDifficulty = "";

    const difficultySettings = {
        easy: {
            count: 8,
            correct: 10,
            incorrect: 0,
            maximum: 80,
            label: "Easy"
        },

        medium: {
            count: 10,
            correct: 10,
            incorrect: -1,
            maximum: 100,
            label: "Medium"
        },

        hard: {
            count: 15,
            correct: 10,
            incorrect: -5,
            maximum: 150,
            label: "Hard"
        }
    };

    function showView(viewName) {
        Object.entries(views).forEach(([name, element]) => {
            if (element) {
                element.hidden = name !== viewName;
            }
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    function returnToHome() {
        if (quizApp) quizApp.hidden = true;
        if (homeView) homeView.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    /* ========================================
       QUESTION BANK AVAILABILITY
    ======================================== */

    function getAvailableQuestionCount(genre, difficulty) {
        if (typeof quizzes === "undefined") return 0;

        const genreBank = quizzes[genre];

        if (!genreBank || !Array.isArray(genreBank[difficulty])) {
            return 0;
        }

        return genreBank[difficulty].length;
    }

    function updateQuizAvailability() {
        const settings = difficultySettings[selectedDifficulty];

        const startButton = document.getElementById("startQuiz");
        const dataNotice = document.getElementById("dataNotice");

        if (!settings || !startButton || !dataNotice) return;

        const availableCount = getAvailableQuestionCount(
            selectedGenre,
            selectedDifficulty
        );

        const isAvailable = availableCount >= settings.count;

        startButton.disabled = !isAvailable;

        if (isAvailable) {
            dataNotice.textContent =
                `${availableCount} questions available. You're ready to begin!`;
        } else {
            dataNotice.textContent =
                `This quiz requires ${settings.count} questions. ` +
                `Currently available: ${availableCount}.`;
        }
    }


    /* ========================================
       SELECT GENRE
    ======================================== */

    const genreCards = document.querySelectorAll(".genre-card");

    function selectGenre(card) {
        selectedGenre = card.dataset.genre;

        const difficultyGenre =
            document.getElementById("difficultyGenre");

        if (difficultyGenre) {
            difficultyGenre.textContent = selectedGenre;
        }

        if (homeView) homeView.hidden = true;
        if (quizApp) quizApp.hidden = false;

        showView("difficulty");
    }

    genreCards.forEach(card => {
        card.addEventListener("click", () => selectGenre(card));

        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                selectGenre(card);
            }
        });
    });


    /* ========================================
       SELECT DIFFICULTY
    ======================================== */

    const difficultyButtons =
        document.querySelectorAll("[data-difficulty]");

    difficultyButtons.forEach(button => {
        button.addEventListener("click", () => {
            selectedDifficulty = button.dataset.difficulty;

            const settings = difficultySettings[selectedDifficulty];

            if (!settings) return;

            const title = document.getElementById("instructionsTitle");
            const subtitle = document.getElementById("instructionsSubtitle");
            const count = document.getElementById("instructionCount");
            const penalty = document.getElementById("instructionPenalty");
            const maximum = document.getElementById("instructionMaximum");

            if (title) {
                title.textContent = `${selectedGenre} — ${settings.label}`;
            }

            if (subtitle) {
                subtitle.textContent =
                    `Here's what you need to know before starting the ${settings.label.toLowerCase()} quiz.`;
            }

            if (count) {
                count.textContent = String(settings.count).padStart(2, "0");
            }

            if (penalty) {
                penalty.textContent = settings.incorrect;
            }

            if (maximum) {
                maximum.textContent = settings.maximum;
            }

            updateQuizAvailability();

            showView("instructions");
        });
    });


    /* ========================================
       START QUIZ
    ======================================== */

    const startQuizButton = document.getElementById("startQuiz");

    if (startQuizButton) {
        startQuizButton.addEventListener("click", () => {
            if (!selectedGenre || !selectedDifficulty) return;

            const settings = difficultySettings[selectedDifficulty];

            if (!settings) return;

            const started = QuizEngine.start(
                selectedGenre,
                selectedDifficulty,
                settings
            );

            if (started) {
                showView("quiz");
            }
        });
    }


    /* ========================================
       BACK BUTTONS
    ======================================== */

    const backToGenres = document.getElementById("backToGenres");

    if (backToGenres) {
        backToGenres.addEventListener("click", returnToHome);
    }

    const backToDifficulty =
        document.getElementById("backToDifficulty");

    if (backToDifficulty) {
        backToDifficulty.addEventListener("click", () => {
            showView("difficulty");
        });
    }

    const exitQuiz = document.getElementById("exitQuiz");

    if (exitQuiz) {
        exitQuiz.addEventListener("click", () => {
            const confirmExit =
                confirm("Are you sure you want to exit this quiz?");

            if (confirmExit) {
                showView("difficulty");
            }
        });
    }


    /* ========================================
       RESULTS NAVIGATION
    ======================================== */

    const retakeQuiz = document.getElementById("retakeQuiz");

    if (retakeQuiz) {
        retakeQuiz.addEventListener("click", () => {
            showView("instructions");
            updateQuizAvailability();
        });
    }

    const tryAnotherDifficulty =
        document.getElementById("tryAnotherDifficulty");

    if (tryAnotherDifficulty) {
        tryAnotherDifficulty.addEventListener("click", () => {
            showView("difficulty");
        });
    }

    const returnHomeButton =
        document.getElementById("returnHome");

    if (returnHomeButton) {
        returnHomeButton.addEventListener("click", returnToHome);
    }

});
