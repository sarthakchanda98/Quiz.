
/* ========================================
   QUIZ ENGINE
======================================== */

const QuizEngine = (() => {

    let questions = [];
    let currentQuestion = 0;
    let selectedOption = null;
    let locked = false;

    let score = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    // Stores the user's response for every question.
    let responses = [];

    let settings = {
        correct: 10,
        incorrect: 0,
        count: 8
    };

    const elements = {
        genre: document.getElementById("quizGenreLabel"),
        difficulty: document.getElementById("quizDifficultyLabel"),
        counter: document.getElementById("questionCounter"),
        answered: document.getElementById("answeredCounter"),
        progress: document.getElementById("quizProgressBar"),
        type: document.getElementById("questionType"),
        question: document.getElementById("questionText"),
        media: document.getElementById("questionMedia"),
        options: document.getElementById("questionOptions"),
        skip: document.getElementById("skipQuestion"),
        submit: document.getElementById("submitAnswer"),
        feedback: document.getElementById("questionFeedback")
    };

    function getElements() {
        return Object.values(elements).every(Boolean);
    }

    function start(genre, difficulty, difficultySettings) {

        const genreBank = quizzes[genre];

        if (!genreBank || !genreBank[difficulty]) {
            alert("No questions are available for this quiz yet.");
            return false;
        }

        const bank = genreBank[difficulty];

        if (bank.length < difficultySettings.count) {
            alert(
                `This quiz needs ${difficultySettings.count} questions, ` +
                `but only ${bank.length} are available.`
            );
            return false;
        }

        if (!getElements()) {
            console.error("Quiz HTML elements could not be found.");
            return false;
        }

        questions = [...bank].slice(0, difficultySettings.count);

        settings = { ...difficultySettings };

        currentQuestion = 0;
        selectedOption = null;
        locked = false;

        score = 0;
        correctCount = 0;
        incorrectCount = 0;
        unansweredCount = 0;

        responses = questions.map(() => ({
            selectedOption: null,
            status: "unanswered"
        }));

        elements.genre.textContent = genre;
        elements.difficulty.textContent = difficultySettings.label;

        renderQuestion();

        return true;
    }

    function renderQuestion() {

        const question = questions[currentQuestion];

        if (!question) return;

        selectedOption = null;
        locked = false;

        elements.counter.textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;

        elements.answered.textContent =
            `${correctCount + incorrectCount + unansweredCount} / ${questions.length} completed`;

        elements.progress.style.width =
            `${(currentQuestion / questions.length) * 100}%`;

        elements.type.textContent =
            `${question.type || "text"} question`.toUpperCase();

        elements.question.textContent = question.question;

        // No feedback is shown during the quiz.
        elements.feedback.textContent = "";
        elements.feedback.className = "question-feedback";

        elements.options.innerHTML = "";

        renderMedia(question);
        elements.options.classList.toggle("free-answer", Boolean(question.input));
        if (question.input === "type") renderTyped();
        else if (question.input === "order") renderOrder(question);
        else renderOptions(question);

        elements.submit.textContent = "Submit & Lock";
        elements.submit.disabled = true;

        elements.skip.disabled = false;
    }

    async function loadWikiImage(img, title) {
        try {
            const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
            const data = await res.json();
            img.src = data.thumbnail.source;
        } catch {
            img.alt = "Image could not load. Check your connection or skip this question.";
        }
    }

    function renderMedia(question) {

        elements.media.innerHTML = "";
        elements.media.hidden = true;

        if (!question.media) return;

        let mediaElement;

        if (question.media.type === "image") {

            mediaElement = document.createElement("img");
            mediaElement.alt = question.media.alt || "Question image";

            if (question.media.wiki) {
                loadWikiImage(mediaElement, question.media.wiki);
            } else {
                mediaElement.src = question.media.src;
            }

        } else if (question.media.type === "audio") {

            mediaElement = document.createElement("audio");
            mediaElement.src = question.media.src;
            mediaElement.controls = true;

        } else if (question.media.type === "video") {

            mediaElement = document.createElement("video");
            mediaElement.src = question.media.src;
            mediaElement.controls = true;
            mediaElement.playsInline = true;

        } else {
            return;
        }

        mediaElement.classList.add("question-media-content");

        elements.media.appendChild(mediaElement);
        elements.media.hidden = false;
    }

    function renderTyped() {
        const input = document.createElement("input");
        input.className = "option-button";
        input.placeholder = "Type your answer";
        input.autocomplete = "off";
        input.setAttribute("aria-label", "Your answer");
        input.addEventListener("input", () => {
            selectedOption = input.value.trim() || null;
            elements.submit.disabled = selectedOption === null;
        });
        input.addEventListener("keydown", event => {
            if (event.key === "Enter") submitAnswer();
        });
        elements.options.appendChild(input);
    }

    function renderOrder(question) {
        const picked = [];
        const hint = document.createElement("p");
        hint.textContent = "Tap in order (earliest first unless the question says otherwise). Tap again to undo.";
        elements.options.appendChild(hint);

        question.items.forEach(item => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "option-button";
            button.textContent = item;
            button.addEventListener("click", () => {
                const at = picked.indexOf(item);
                if (at < 0) picked.push(item); else picked.splice(at, 1);
                elements.options.querySelectorAll("button").forEach(b => {
                    const i = picked.indexOf(b.dataset.item);
                    b.textContent = i < 0 ? b.dataset.item : `${i + 1}. ${b.dataset.item}`;
                    b.classList.toggle("selected", i >= 0);
                });
                const done = picked.length === question.items.length;
                selectedOption = done ? [...picked] : null;
                elements.submit.disabled = !done;
            });
            button.dataset.item = item;
            elements.options.appendChild(button);
        });
    }

    const clean = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .toLowerCase().replace(/[^a-z0-9]/g, "");

    // Levenshtein edit distance.
    function distance(a, b) {
        let row = Array.from({ length: b.length + 1 }, (_, i) => i);
        for (let i = 1; i <= a.length; i++) {
            const next = [i];
            for (let j = 1; j <= b.length; j++) {
                next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
            }
            row = next;
        }
        return row[b.length];
    }

    function isCorrect(question, value) {
        if (question.input === "order") return value.join() === question.correct.join();
        if (question.input === "type") {
            // Full name or surname, allowing small typos (never in numbers).
            const typed = clean(value);
            return question.accept.some(name => {
                const last = name.split(" ").pop();
                return [clean(name), last.length > 4 ? clean(last) : ""].some(target => {
                    if (!target) return false;
                    const slack = /\d/.test(target) || target.length < 5 ? 0 : target.length < 10 ? 1 : 2;
                    return distance(typed, target) <= slack;
                });
            });
        }
        return value === question.answer;
    }

    function answerText(question, value) {
        if (question.input === "order") return value.join(" → ");
        if (question.input === "type") return value;
        return question.options[value];
    }

    function renderOptions(question) {

        question.options.forEach((option, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "option-button";
            button.textContent = option;

            button.addEventListener("click", () => {
                selectOption(index);
            });

            elements.options.appendChild(button);
        });
    }

    function selectOption(index) {

        if (locked) return;

        selectedOption = index;

        const buttons =
            elements.options.querySelectorAll(".option-button");

        buttons.forEach((button, buttonIndex) => {
            button.classList.toggle(
                "selected",
                buttonIndex === index
            );
        });

        elements.submit.disabled = false;
    }

    function submitAnswer() {

        if (locked || selectedOption === null) return;

        locked = true;

        const question = questions[currentQuestion];

        // Save the selected answer without showing correctness.
        responses[currentQuestion] = {
            selectedOption: selectedOption,
            status: isCorrect(question, selectedOption)
                ? "correct"
                : "incorrect"
        };

        // Calculate the score internally.
        if (isCorrect(question, selectedOption)) {
            score += settings.correct;
            correctCount++;
        } else {
            score += settings.incorrect;
            incorrectCount++;
        }

        // Lock all options.
        const buttons =
            elements.options.querySelectorAll(".option-button");

        buttons.forEach(button => {
            button.disabled = true;
        });

        elements.skip.disabled = true;

        // No correct/incorrect styling or feedback here.
        elements.submit.textContent =
            currentQuestion === questions.length - 1
                ? "Finish Quiz"
                : "Next Question";

        updateAnsweredCounter();
    }

    function skipQuestion() {

        if (locked) return;

        responses[currentQuestion] = {
            selectedOption: null,
            status: "unanswered"
        };

        unansweredCount++;

        nextQuestion();
    }

    function updateAnsweredCounter() {

        elements.answered.textContent =
            `${correctCount + incorrectCount + unansweredCount} / ${questions.length} completed`;
    }

    function nextQuestion() {

        currentQuestion++;

        if (currentQuestion >= questions.length) {
            finish();
            return;
        }

        renderQuestion();
    }

    function renderAnswerReview() {

        const reviewContainer =
            document.getElementById("answerReview");

        if (!reviewContainer) {
            console.error("Answer review container is missing from index.html.");
            return;
        }

        reviewContainer.innerHTML = "";

        questions.forEach((question, index) => {

            const response = responses[index];

            const card = document.createElement("article");
            card.className = "review-card";

            const heading = document.createElement("div");
            heading.className = "review-question-heading";

            const questionNumber = document.createElement("span");
            questionNumber.className = "review-question-number";
            questionNumber.textContent = `QUESTION ${index + 1}`;

            const status = document.createElement("span");
            status.className = `review-status ${response.status}`;
            status.textContent =
                response.status === "correct"
                    ? "Correct"
                    : response.status === "incorrect"
                        ? "Incorrect"
                        : "Not attempted";

            heading.append(questionNumber, status);

            const questionText = document.createElement("h3");
            questionText.className = "review-question-text";
            questionText.textContent = question.question;

            const userAnswer = document.createElement("p");
            userAnswer.className = "review-answer";

            const userAnswerLabel = document.createElement("strong");
            userAnswerLabel.textContent = "Your answer: ";

            const userAnswerText = document.createElement("span");

            userAnswerText.textContent =
                response.selectedOption === null
                    ? "Not attempted"
                    : answerText(question, response.selectedOption);

            userAnswer.append(userAnswerLabel, userAnswerText);

            const correctAnswer = document.createElement("p");
            correctAnswer.className = "review-answer";

            const correctAnswerLabel = document.createElement("strong");
            correctAnswerLabel.textContent = "Correct answer: ";

            const correctAnswerText = document.createElement("span");
            correctAnswerText.textContent =
                answerText(question,
                    question.input === "order" ? question.correct
                        : question.input === "type" ? question.accept[0]
                        : question.answer);

            correctAnswer.append(
                correctAnswerLabel,
                correctAnswerText
            );

            card.append(
                heading,
                questionText,
                userAnswer,
                correctAnswer
            );

            reviewContainer.appendChild(card);
        });
    }

    const STORE = "quizProgress";

    function loadProgress() {
        try { return JSON.parse(localStorage.getItem(STORE)) || {}; }
        catch { return {}; }
    }

    function saveProgress() {
        const all = loadProgress();
        const key = `${elements.genre.textContent} · ${elements.difficulty.textContent}`;
        const old = all[key] || { best: -Infinity, plays: 0 };
        all[key] = {
            best: Math.max(old.best, score),
            max: questions.length * settings.correct,
            plays: old.plays + 1
        };
        try { localStorage.setItem(STORE, JSON.stringify(all)); } catch {}
        renderProgress();
    }

    function renderProgress() {
        const list = document.getElementById("progressList");
        const entries = Object.entries(loadProgress());
        document.getElementById("progressPlaceholder").hidden = entries.length > 0;
        list.replaceChildren(...entries.map(([name, p]) => {
            const card = document.createElement("article");
            card.className = "review-card";
            card.textContent = `${name}: best ${p.best} / ${p.max}, played ${p.plays}`;
            return card;
        }));
    }

    function finish() {

        elements.progress.style.width = "100%";

        const maximum = questions.length * settings.correct;

        const accuracy = questions.length
            ? Math.round((correctCount / questions.length) * 100)
            : 0;

        document.getElementById("finalScore").textContent = score;
        document.getElementById("maximumScore").textContent = `/ ${maximum}`;

        document.getElementById("correctCount").textContent = correctCount;
        document.getElementById("incorrectCount").textContent = incorrectCount;
        document.getElementById("unansweredCount").textContent = unansweredCount;
        document.getElementById("accuracyCount").textContent = accuracy + "%";

        document.getElementById("resultsSubtitle").textContent =
            `${elements.genre.textContent} · ${elements.difficulty.textContent}`;

        document.getElementById("resultMessage").textContent =
            correctCount === questions.length
                ? "Perfect score! Excellent work!"
                : correctCount >= questions.length / 2
                    ? "Good effort! Keep practising."
                    : "Keep learning. You'll improve with practice!";

        renderAnswerReview();
        saveProgress();

        document.getElementById("quizView").hidden = true;
        document.getElementById("resultsView").hidden = false;
    }

    function bindEvents() {

        elements.submit.addEventListener("click", () => {

            if (!locked) {
                submitAnswer();
            } else {
                nextQuestion();
            }

        });

        elements.skip.addEventListener("click", skipQuestion);
    }

    bindEvents();
    renderProgress();

    function reset() {

        questions = [];
        currentQuestion = 0;
        selectedOption = null;
        locked = false;

        score = 0;
        correctCount = 0;
        incorrectCount = 0;
        unansweredCount = 0;

        responses = [];
    }

    return {
        start,
        reset
    };

})();
