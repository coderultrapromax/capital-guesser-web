// Capital Guesser — quiz logic, data loading, scoring and interactions.
(() => {
    "use strict";

    // ------------------------------------------------------------
    // 1. Configuration and application state
    // ------------------------------------------------------------

    const API_URL =
        "https://restcountries.com/v3.1/all?fields=name,capital,region,subregion,cca2";

    // Offline fallback dataset. Each country is an object so extra fields such as
    // acceptedCapitals can be added without changing the quiz engine.
    let countries = [{"name": "Afghanistan", "capital": "Kabul", "region": "Asia", "code": "AF"}, {"name": "Armenia", "capital": "Yerevan", "region": "Asia", "code": "AM"}, {"name": "Azerbaijan", "capital": "Baku", "region": "Asia", "code": "AZ"}, {"name": "Bahrain", "capital": "Manama", "region": "Asia", "code": "BH"}, {"name": "Bangladesh", "capital": "Dhaka", "region": "Asia", "code": "BD"}, {"name": "Bhutan", "capital": "Thimphu", "region": "Asia", "code": "BT"}, {"name": "Brunei", "capital": "Bandar Seri Begawan", "region": "Asia", "code": "BN"}, {"name": "Cambodia", "capital": "Phnom Penh", "region": "Asia", "code": "KH"}, {"name": "China", "capital": "Beijing", "region": "Asia", "code": "CN"}, {"name": "India", "capital": "New Delhi", "region": "Asia", "code": "IN"}, {"name": "Indonesia", "capital": "Jakarta", "region": "Asia", "code": "ID"}, {"name": "Iran", "capital": "Tehran", "region": "Asia", "code": "IR"}, {"name": "Iraq", "capital": "Baghdad", "region": "Asia", "code": "IQ"}, {"name": "Israel", "capital": "Jerusalem", "region": "Asia", "code": "IL"}, {"name": "Japan", "capital": "Tokyo", "region": "Asia", "code": "JP"}, {"name": "Jordan", "capital": "Amman", "region": "Asia", "code": "JO"}, {"name": "Kazakhstan", "capital": "Astana", "region": "Asia", "code": "KZ"}, {"name": "Kuwait", "capital": "Kuwait City", "region": "Asia", "code": "KW"}, {"name": "Kyrgyzstan", "capital": "Bishkek", "region": "Asia", "code": "KG"}, {"name": "Laos", "capital": "Vientiane", "region": "Asia", "code": "LA"}, {"name": "Lebanon", "capital": "Beirut", "region": "Asia", "code": "LB"}, {"name": "Malaysia", "capital": "Kuala Lumpur", "region": "Asia", "code": "MY"}, {"name": "Maldives", "capital": "Male", "region": "Asia", "code": "MV"}, {"name": "Mongolia", "capital": "Ulaanbaatar", "region": "Asia", "code": "MN"}, {"name": "Myanmar", "capital": "Naypyidaw", "region": "Asia", "code": "MM"}, {"name": "Nepal", "capital": "Kathmandu", "region": "Asia", "code": "NP"}, {"name": "North Korea", "capital": "Pyongyang", "region": "Asia", "code": "KP"}, {"name": "Oman", "capital": "Muscat", "region": "Asia", "code": "OM"}, {"name": "Pakistan", "capital": "Islamabad", "region": "Asia", "code": "PK"}, {"name": "Philippines", "capital": "Manila", "region": "Asia", "code": "PH"}, {"name": "Qatar", "capital": "Doha", "region": "Asia", "code": "QA"}, {"name": "Saudi Arabia", "capital": "Riyadh", "region": "Asia", "code": "SA"}, {"name": "Singapore", "capital": "Singapore", "region": "Asia", "code": "SG"}, {"name": "South Korea", "capital": "Seoul", "region": "Asia", "code": "KR"}, {"name": "Sri Lanka", "capital": "Sri Jayawardenepura Kotte", "region": "Asia", "code": "LK"}, {"name": "Thailand", "capital": "Bangkok", "region": "Asia", "code": "TH"}, {"name": "United Arab Emirates", "capital": "Abu Dhabi", "region": "Asia", "code": "AE"}, {"name": "Vietnam", "capital": "Hanoi", "region": "Asia", "code": "VN"}, {"name": "Albania", "capital": "Tirana", "region": "Europe", "code": "AL"}, {"name": "Austria", "capital": "Vienna", "region": "Europe", "code": "AT"}, {"name": "Belgium", "capital": "Brussels", "region": "Europe", "code": "BE"}, {"name": "Croatia", "capital": "Zagreb", "region": "Europe", "code": "HR"}, {"name": "Czechia", "capital": "Prague", "region": "Europe", "code": "CZ"}, {"name": "Denmark", "capital": "Copenhagen", "region": "Europe", "code": "DK"}, {"name": "Finland", "capital": "Helsinki", "region": "Europe", "code": "FI"}, {"name": "France", "capital": "Paris", "region": "Europe", "code": "FR"}, {"name": "Germany", "capital": "Berlin", "region": "Europe", "code": "DE"}, {"name": "Greece", "capital": "Athens", "region": "Europe", "code": "GR"}, {"name": "Hungary", "capital": "Budapest", "region": "Europe", "code": "HU"}, {"name": "Iceland", "capital": "Reykjavik", "region": "Europe", "code": "IS"}, {"name": "Ireland", "capital": "Dublin", "region": "Europe", "code": "IE"}, {"name": "Italy", "capital": "Rome", "region": "Europe", "code": "IT"}, {"name": "Netherlands", "capital": "Amsterdam", "region": "Europe", "code": "NL"}, {"name": "Norway", "capital": "Oslo", "region": "Europe", "code": "NO"}, {"name": "Poland", "capital": "Warsaw", "region": "Europe", "code": "PL"}, {"name": "Portugal", "capital": "Lisbon", "region": "Europe", "code": "PT"}, {"name": "Romania", "capital": "Bucharest", "region": "Europe", "code": "RO"}, {"name": "Russia", "capital": "Moscow", "region": "Europe", "code": "RU"}, {"name": "Spain", "capital": "Madrid", "region": "Europe", "code": "ES"}, {"name": "Sweden", "capital": "Stockholm", "region": "Europe", "code": "SE"}, {"name": "Switzerland", "capital": "Bern", "region": "Europe", "code": "CH"}, {"name": "Ukraine", "capital": "Kyiv", "region": "Europe", "code": "UA"}, {"name": "United Kingdom", "capital": "London", "region": "Europe", "code": "GB"}, {"name": "Algeria", "capital": "Algiers", "region": "Africa", "code": "DZ"}, {"name": "Angola", "capital": "Luanda", "region": "Africa", "code": "AO"}, {"name": "Botswana", "capital": "Gaborone", "region": "Africa", "code": "BW"}, {"name": "Cameroon", "capital": "Yaounde", "region": "Africa", "code": "CM"}, {"name": "Democratic Republic of the Congo", "capital": "Kinshasa", "region": "Africa", "code": "CD"}, {"name": "Egypt", "capital": "Cairo", "region": "Africa", "code": "EG"}, {"name": "Ethiopia", "capital": "Addis Ababa", "region": "Africa", "code": "ET"}, {"name": "Ghana", "capital": "Accra", "region": "Africa", "code": "GH"}, {"name": "Kenya", "capital": "Nairobi", "region": "Africa", "code": "KE"}, {"name": "Madagascar", "capital": "Antananarivo", "region": "Africa", "code": "MG"}, {"name": "Morocco", "capital": "Rabat", "region": "Africa", "code": "MA"}, {"name": "Mozambique", "capital": "Maputo", "region": "Africa", "code": "MZ"}, {"name": "Namibia", "capital": "Windhoek", "region": "Africa", "code": "NA"}, {"name": "Nigeria", "capital": "Abuja", "region": "Africa", "code": "NG"}, {"name": "Rwanda", "capital": "Kigali", "region": "Africa", "code": "RW"}, {"name": "Senegal", "capital": "Dakar", "region": "Africa", "code": "SN"}, {"name": "South Africa", "capital": "Pretoria", "acceptedCapitals": ["Pretoria", "Cape Town", "Bloemfontein"], "region": "Africa", "code": "ZA"}, {"name": "Sudan", "capital": "Khartoum", "region": "Africa", "code": "SD"}, {"name": "Tanzania", "capital": "Dodoma", "region": "Africa", "code": "TZ"}, {"name": "Tunisia", "capital": "Tunis", "region": "Africa", "code": "TN"}, {"name": "Uganda", "capital": "Kampala", "region": "Africa", "code": "UG"}, {"name": "Zambia", "capital": "Lusaka", "region": "Africa", "code": "ZM"}, {"name": "Zimbabwe", "capital": "Harare", "region": "Africa", "code": "ZW"}, {"name": "Antigua and Barbuda", "capital": "Saint John's", "region": "North America", "code": "AG"}, {"name": "Bahamas", "capital": "Nassau", "region": "North America", "code": "BS"}, {"name": "Barbados", "capital": "Bridgetown", "region": "North America", "code": "BB"}, {"name": "Belize", "capital": "Belmopan", "region": "North America", "code": "BZ"}, {"name": "Canada", "capital": "Ottawa", "region": "North America", "code": "CA"}, {"name": "Costa Rica", "capital": "San Jose", "region": "North America", "code": "CR"}, {"name": "Cuba", "capital": "Havana", "region": "North America", "code": "CU"}, {"name": "Dominican Republic", "capital": "Santo Domingo", "region": "North America", "code": "DO"}, {"name": "El Salvador", "capital": "San Salvador", "region": "North America", "code": "SV"}, {"name": "Guatemala", "capital": "Guatemala City", "region": "North America", "code": "GT"}, {"name": "Haiti", "capital": "Port-au-Prince", "region": "North America", "code": "HT"}, {"name": "Honduras", "capital": "Tegucigalpa", "region": "North America", "code": "HN"}, {"name": "Jamaica", "capital": "Kingston", "region": "North America", "code": "JM"}, {"name": "Mexico", "capital": "Mexico City", "region": "North America", "code": "MX"}, {"name": "Nicaragua", "capital": "Managua", "region": "North America", "code": "NI"}, {"name": "Panama", "capital": "Panama City", "region": "North America", "code": "PA"}, {"name": "Trinidad and Tobago", "capital": "Port of Spain", "region": "North America", "code": "TT"}, {"name": "United States", "capital": "Washington, D.C.", "region": "North America", "code": "US"}, {"name": "Argentina", "capital": "Buenos Aires", "region": "South America", "code": "AR"}, {"name": "Bolivia", "capital": "Sucre", "region": "South America", "code": "BO"}, {"name": "Brazil", "capital": "Brasilia", "region": "South America", "code": "BR"}, {"name": "Chile", "capital": "Santiago", "region": "South America", "code": "CL"}, {"name": "Colombia", "capital": "Bogota", "region": "South America", "code": "CO"}, {"name": "Ecuador", "capital": "Quito", "region": "South America", "code": "EC"}, {"name": "Guyana", "capital": "Georgetown", "region": "South America", "code": "GY"}, {"name": "Paraguay", "capital": "Asuncion", "region": "South America", "code": "PY"}, {"name": "Peru", "capital": "Lima", "region": "South America", "code": "PE"}, {"name": "Suriname", "capital": "Paramaribo", "region": "South America", "code": "SR"}, {"name": "Uruguay", "capital": "Montevideo", "region": "South America", "code": "UY"}, {"name": "Venezuela", "capital": "Caracas", "region": "South America", "code": "VE"}, {"name": "Australia", "capital": "Canberra", "region": "Oceania", "code": "AU"}, {"name": "Fiji", "capital": "Suva", "region": "Oceania", "code": "FJ"}, {"name": "New Zealand", "capital": "Wellington", "region": "Oceania", "code": "NZ"}, {"name": "Papua New Guinea", "capital": "Port Moresby", "region": "Oceania", "code": "PG"}, {"name": "Samoa", "capital": "Apia", "region": "Oceania", "code": "WS"}, {"name": "Solomon Islands", "capital": "Honiara", "region": "Oceania", "code": "SB"}, {"name": "Tonga", "capital": "Nuku'alofa", "region": "Oceania", "code": "TO"}, {"name": "Vanuatu", "capital": "Port Vila", "region": "Oceania", "code": "VU"}];

    let region = "All countries";
    let mode = "easy"; // easy | hard | even-harder
    let quizSize = 10;
    let questions = [];
    let currentCategoryCountryCount = 0;
    let questionIndex = 0;
    let score = 0;
    let hasAnswered = false;
    let selectedEasyAnswer = null; // Easy mode answer awaiting explicit submission.
    let quizStartTime = 0;
    let timerInterval = null;

    let stats = { played: 0, correct: 0, games: 0, badgeProgress: {} };

    const $ = (id) => document.getElementById(id);
    const SCREEN_IDS = ["home", "setup", "play", "results", "stats", "badges", "badge-detail"];

    // Load saved statistics safely. A blocked/cleared localStorage won't break the quiz.
    try {
        stats = { ...stats, ...JSON.parse(localStorage.getItem("capitalGuesserStats") || "{}") };
        stats.badgeProgress = stats.badgeProgress || {};
    } catch (error) {
        console.warn("Saved quiz statistics could not be loaded.", error);
    }

    // ------------------------------------------------------------
    // 2. Shared utility functions
    // ------------------------------------------------------------

    function showScreen(screenId) {
        SCREEN_IDS.forEach((id) => {
            $(id).classList.toggle("hidden", id !== screenId);
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function shuffle(items) {
        return [...items].sort(() => Math.random() - 0.5);
    }

    // Convert an ISO country code (e.g. DK) into its flag emoji.
    function flagEmoji(countryCode) {
        if (!countryCode || countryCode.length !== 2) return "🌐";

        return [...countryCode.toUpperCase()]
            .map((letter) => String.fromCodePoint(127397 + letter.charCodeAt(0)))
            .join("");
    }

    function formatTime(totalSeconds) {
        const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
        const seconds = String(totalSeconds % 60).padStart(2, "0");
        return `${minutes}:${seconds}`;
    }

    // Show milliseconds on the one-time badge congratulations card.
    function formatPreciseTime(milliseconds) {
        const safeMilliseconds = Math.max(0, Math.floor(milliseconds));
        const minutes = String(Math.floor(safeMilliseconds / 60000)).padStart(2, "0");
        const seconds = String(Math.floor((safeMilliseconds % 60000) / 1000)).padStart(2, "0");
        const millis = String(safeMilliseconds % 1000).padStart(3, "0");
        return `${minutes}:${seconds}.${millis}`;
    }

    function stopTimer() {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    // ------------------------------------------------------------
    // 3. Statistics
    // ------------------------------------------------------------

    function updateStatsDisplay() {
        const accuracy = stats.played
            ? Math.round((stats.correct / stats.played) * 100)
            : 0;

        $("home-played").textContent = stats.played;
        $("home-correct").textContent = stats.correct;
        $("home-accuracy").textContent = `${accuracy}%`;

        $("stat-played").textContent = stats.played;
        $("stat-correct").textContent = stats.correct;
        $("stat-accuracy").textContent = `${accuracy}%`;
        $("stat-games").textContent = `${stats.games} quizzes completed`;
    }

    function saveStats() {
        try {
            localStorage.setItem("capitalGuesserStats", JSON.stringify(stats));
        } catch (error) {
            console.warn("Quiz statistics could not be saved.", error);
        }
        updateStatsDisplay();
    }

    // ------------------------------------------------------------
    // 3A. Badge collection and per-badge progress
    // ------------------------------------------------------------

    const BADGE_CATEGORIES = [
        "All countries", "Africa", "Asia", "Europe",
        "North America", "South America", "Oceania"
    ];
    const BADGE_MODES = [
        { id: "easy", label: "Easy" },
        { id: "hard", label: "Hard" },
        { id: "even-harder", label: "Even Harder" }
    ];

    let selectedBadge = { category: "All countries", mode: "easy" };

    function badgeKey(category, difficulty) {
        return `${category}::${difficulty}`;
    }

    function getBadgeRecord(category, difficulty) {
        const saved = stats.badgeProgress[badgeKey(category, difficulty)] || {};
        return {
            completions: Number(saved.completions) || 0,
            achieved: Boolean(saved.achieved),
            bestTime: saved.bestTime ?? null,
            bestTimeMs: saved.bestTimeMs ?? null,
            achievedAt: saved.achievedAt ?? null,
            successfulAttempts: Number.isFinite(saved.successfulAttempts)
                ? saved.successfulAttempts
                : (saved.achieved ? 1 : 0),
            attempts: Array.isArray(saved.attempts) ? saved.attempts : []
        };
    }

    function getSuccessfulAttemptCount(record) {
        return Number.isFinite(record.successfulAttempts)
            ? record.successfulAttempts
            : (record.achieved ? 1 : 0);
    }

    function renderBadges() {
        const grid = $("badges-grid");
        if (!grid) return;

        grid.innerHTML = "";

        let totalSuccessfulAttempts = 0;
        let uniqueBadgesEarned = 0;
        BADGE_CATEGORIES.forEach((category) => {
            BADGE_MODES.forEach((difficulty) => {
                const record = getBadgeRecord(category, difficulty.id);
                totalSuccessfulAttempts += getSuccessfulAttemptCount(record);
                if (record.achieved) uniqueBadgesEarned++;
            });
        });
        $("badge-total-attempts").textContent = totalSuccessfulAttempts;
        $("badge-unique-count").textContent = uniqueBadgesEarned;

        BADGE_CATEGORIES.forEach((category) => {
            const card = document.createElement("article");
            card.className = "badge-card";

            const title = document.createElement("strong");
            title.textContent = category;
            card.appendChild(title);

            const levels = document.createElement("div");
            levels.className = "badge-levels";

            BADGE_MODES.forEach((difficulty) => {
                const record = getBadgeRecord(category, difficulty.id);
                const item = document.createElement("button");
                item.type = "button";
                item.className = `badge-level${record.achieved ? " is-achieved" : ""}`;
                item.setAttribute("aria-label", `${category}, ${difficulty.label} badge details`);

                const image = document.createElement("img");

                // Unlocked medals use the matching solid shield artwork.
                // Locked medals continue to use the empty placeholder shield.
                const medalAssets = {
                    easy: "assets/badge-bronze.svg",
                    hard: "assets/badge-silver.svg",
                    "even-harder": "assets/badge-gold.svg"
                };

                image.src = record.achieved
                    ? medalAssets[difficulty.id]
                    : "assets/empty-shield.png";
                image.alt = record.achieved
                    ? `${difficulty.label} medal achieved`
                    : "Badge not yet achieved";
                image.className = "badge-shield";
                item.appendChild(image);

                const label = document.createElement("span");
                label.textContent = difficulty.label;
                item.appendChild(label);

                const state = document.createElement("small");
                const successfulAttempts = getSuccessfulAttemptCount(record);
                state.textContent = successfulAttempts > 0
                    ? `${successfulAttempts} ${successfulAttempts === 1 ? "attempt" : "attempts"}`
                    : "Locked";
                item.appendChild(state);

                item.addEventListener("click", () => openBadgeDetails(category, difficulty.id));
                levels.appendChild(item);
            });

            card.appendChild(levels);
            grid.appendChild(card);
        });
    }

    function openBadgeDetails(category, difficulty) {
        selectedBadge = { category, mode: difficulty };
        const modeLabel = BADGE_MODES.find((item) => item.id === difficulty)?.label || difficulty;
        const record = getBadgeRecord(category, difficulty);
        const attempts = [...record.attempts].sort((a, b) =>
            new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime()
        );
        const successfulAttempts = getSuccessfulAttemptCount(record);

        $("detail-badge-title").textContent = `${category} · ${modeLabel}`;
        $("detail-badge-status").textContent = record.achieved ? "✓ Badge achieved" : "○ Not yet achieved";
        $("detail-badge-status").classList.toggle("achieved", record.achieved);
        $("detail-completions").textContent = successfulAttempts;

        const bestMilliseconds = record.bestTimeMs !== null
            ? record.bestTimeMs
            : (record.bestTime === null ? null : record.bestTime * 1000);
        $("detail-best-time").textContent = bestMilliseconds === null
            ? "—"
            : formatPreciseTime(bestMilliseconds);

        $("detail-badge-reason").textContent = record.achieved
            ? `You earned this badge by answering every question correctly in a complete ${category} quiz on ${modeLabel} difficulty. Every additional perfect full-category attempt is recorded here.`
            : `To earn this badge, complete a quiz containing every available country in ${category} on ${modeLabel} difficulty and answer 100% of the questions correctly in that single attempt.`;

        const detailMedalAssets = {
            easy: "assets/badge-bronze.svg",
            hard: "assets/badge-silver.svg",
            "even-harder": "assets/badge-gold.svg"
        };

        $("detail-badge-image").src = record.achieved
            ? detailMedalAssets[difficulty]
            : "assets/empty-shield.png";
        $("detail-badge-image").alt = record.achieved
            ? `${category} ${modeLabel} medal achieved`
            : `${category} ${modeLabel} badge not yet achieved`;

        renderBadgeProgressGraph(attempts);
        renderBadgeAttemptHistory(attempts, successfulAttempts);
        showScreen("badge-detail");
    }

    // Draw a lightweight SVG line graph from this badge's saved successful attempts.
    // The vertical axis is elapsed time: a descending line means the player is faster.
    function renderBadgeProgressGraph(attempts) {
        const container = $("detail-progress-graph");
        const note = $("detail-graph-note");
        container.innerHTML = "";

        if (!attempts.length) {
            note.textContent = "Your existing badge is preserved. Detailed attempt tracking starts with this update.";
            return;
        }

        note.textContent = attempts.length === 1
            ? "One perfect attempt recorded. Complete another to create your progression line."
            : "Completion time by successful attempt. A downward line means you're getting faster.";

        const namespace = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(namespace, "svg");
        svg.setAttribute("viewBox", "0 0 560 220");
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", "Line graph showing completion time for each successful attempt");
        svg.classList.add("badge-progress-svg");

        const values = attempts.map((attempt) => Math.max(0, Number(attempt.elapsedMs) || 0) / 1000);
        const minValue = Math.min(...values);
        const maxValue = Math.max(...values);
        const range = Math.max(maxValue - minValue, 1);
        const left = 58, right = 535, top = 18, bottom = 170;
        const xFor = (index) => attempts.length === 1
            ? (left + right) / 2
            : left + (index / (attempts.length - 1)) * (right - left);
        const yFor = (value) => top + ((maxValue - value) / range) * (bottom - top);

        // Three quiet horizontal guide lines make the time scale easier to read.
        for (let line = 0; line < 3; line++) {
            const y = top + (line / 2) * (bottom - top);
            const gridLine = document.createElementNS(namespace, "line");
            gridLine.setAttribute("x1", left);
            gridLine.setAttribute("x2", right);
            gridLine.setAttribute("y1", y);
            gridLine.setAttribute("y2", y);
            gridLine.setAttribute("class", "badge-graph-gridline");
            svg.appendChild(gridLine);
        }

        const topLabel = document.createElementNS(namespace, "text");
        topLabel.setAttribute("x", "4");
        topLabel.setAttribute("y", String(top + 4));
        topLabel.setAttribute("class", "badge-graph-axis-label");
        topLabel.textContent = `${maxValue.toFixed(1)}s`;
        svg.appendChild(topLabel);

        const bottomLabel = document.createElementNS(namespace, "text");
        bottomLabel.setAttribute("x", "4");
        bottomLabel.setAttribute("y", String(bottom + 4));
        bottomLabel.setAttribute("class", "badge-graph-axis-label");
        bottomLabel.textContent = `${minValue.toFixed(1)}s`;
        svg.appendChild(bottomLabel);

        if (attempts.length > 1) {
            const polyline = document.createElementNS(namespace, "polyline");
            polyline.setAttribute("points", values.map((value, index) => `${xFor(index)},${yFor(value)}`).join(" "));
            polyline.setAttribute("class", "badge-graph-line");
            svg.appendChild(polyline);
        }

        values.forEach((value, index) => {
            const circle = document.createElementNS(namespace, "circle");
            circle.setAttribute("cx", String(xFor(index)));
            circle.setAttribute("cy", String(yFor(value)));
            circle.setAttribute("r", "5");
            circle.setAttribute("class", "badge-graph-point");
            const title = document.createElementNS(namespace, "title");
            title.textContent = `Attempt ${index + 1}: ${formatPreciseTime(attempts[index].elapsedMs)}`;
            circle.appendChild(title);
            svg.appendChild(circle);
        });

        const xTitle = document.createElementNS(namespace, "text");
        xTitle.setAttribute("x", "296");
        xTitle.setAttribute("y", "207");
        xTitle.setAttribute("text-anchor", "middle");
        xTitle.setAttribute("class", "badge-graph-axis-title");
        xTitle.textContent = "Successful attempt";
        svg.appendChild(xTitle);
        container.appendChild(svg);
    }

    // Show every saved perfect attempt in chronological order.
    function renderBadgeAttemptHistory(attempts, successfulAttempts) {
        const container = $("detail-attempt-history");
        container.innerHTML = "";

        if (!attempts.length) {
            const empty = document.createElement("p");
            empty.className = "badge-history-note";
            empty.textContent = successfulAttempts > 0
                ? "Your previously earned badge is retained. Older attempts were not saved individually, so their dates and times cannot be reconstructed."
                : "No successful attempts yet. A full-category quiz with 100% accuracy will appear here.";
            container.appendChild(empty);
            return;
        }

        const table = document.createElement("table");
        table.className = "badge-history-table";
        const head = document.createElement("thead");
        const headerRow = document.createElement("tr");
        ["Attempt", "Completed", "Time", "Accuracy"].forEach((label) => {
            const th = document.createElement("th");
            th.textContent = label;
            headerRow.appendChild(th);
        });
        head.appendChild(headerRow);
        table.appendChild(head);

        const body = document.createElement("tbody");
        attempts.forEach((attempt, index) => {
            const row = document.createElement("tr");
            const date = new Date(attempt.completedAt);
            const cells = [
                `#${index + 1}`,
                Number.isNaN(date.getTime()) ? "Date unavailable" : new Intl.DateTimeFormat(undefined, { day: "2-digit", month: "short", year: "numeric" }).format(date),
                formatPreciseTime(attempt.elapsedMs),
                `${attempt.accuracy ?? 100}%`
            ];
            cells.forEach((value, cellIndex) => {
                const cell = document.createElement("td");
                cell.textContent = value;
                if (cellIndex === 2) cell.className = "history-time";
                row.appendChild(cell);
            });
            body.appendChild(row);
        });
        table.appendChild(body);
        container.appendChild(table);
    }

    function recordBadgeQuiz(category, difficulty, questionCount, categoryCountryCount, correctCount, elapsedSeconds, elapsedMilliseconds) {
        const key = badgeKey(category, difficulty);
        const previous = getBadgeRecord(category, difficulty);
        const fullCategoryQuiz = questionCount === categoryCountryCount;
        const perfectFullQuiz = fullCategoryQuiz && correctCount === questionCount;
        const attempts = [...previous.attempts];
        const now = new Date().toISOString();

        // Only a perfect, full-category quiz is a successful badge attempt.
        if (perfectFullQuiz) {
            attempts.push({
                completedAt: now,
                elapsedMs: Math.max(0, Math.floor(elapsedMilliseconds)),
                accuracy: 100
            });
        }

        const previousSuccessfulAttempts = previous.successfulAttempts;
        const successfulAttempts = previousSuccessfulAttempts + (perfectFullQuiz ? 1 : 0);
        const previousBestMilliseconds = previous.bestTimeMs !== null
            ? previous.bestTimeMs
            : (previous.bestTime === null ? null : previous.bestTime * 1000);
        const bestTimeMs = perfectFullQuiz
            ? (previousBestMilliseconds === null
                ? Math.max(0, Math.floor(elapsedMilliseconds))
                : Math.min(previousBestMilliseconds, Math.max(0, Math.floor(elapsedMilliseconds))))
            : previousBestMilliseconds;

        stats.badgeProgress[key] = {
            // Keep the old completion field for compatibility with earlier saved data.
            completions: previous.completions + (fullCategoryQuiz ? 1 : 0),
            successfulAttempts,
            attempts,
            achieved: previous.achieved || perfectFullQuiz,
            bestTime: bestTimeMs === null ? null : bestTimeMs / 1000,
            bestTimeMs,
            achievedAt: previous.achievedAt || (perfectFullQuiz ? now : null)
        };
    }

    function refreshBadgeCollection() {
        renderBadges();
        if ($("badge-detail") && !$("badge-detail").classList.contains("hidden")) {
            openBadgeDetails(selectedBadge.category, selectedBadge.mode);
        }
    }

    // ------------------------------------------------------------
    // 4. Country data loading and region handling
    // ------------------------------------------------------------

    function getQuizRegion(country) {
        if (country.region === "Americas") {
            return country.subregion === "South America"
                ? "South America"
                : "North America";
        }
        return country.region;
    }

    function updateRegionCounts() {
        document.querySelectorAll(".region").forEach((button) => {
            const count = countries.filter((country) =>
                button.dataset.region === "All countries" ||
                country.region === button.dataset.region
            ).length;

            button.querySelector("small").textContent = `${count} countries`;
        });
    }

    async function loadCountries() {
        const status = $("dataset-status");

        try {
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error("Country dataset request failed.");

            const apiCountries = await response.json();

            const refreshedCountries = apiCountries
                .filter((country) =>
                    country.name?.common &&
                    country.capital?.length &&
                    country.cca2
                )
                .map((country) => {
                    const countryName = country.name.common;

                    return {
                        name: countryName,
                        capital: country.capital[0],
                        // Preserve manually curated multiple-capital answers.
                        acceptedCapitals: countryName === "South Africa"
                            ? ["Pretoria", "Cape Town", "Bloemfontein"]
                            : [country.capital[0]],
                        region: getQuizRegion(country),
                        code: country.cca2
                    };
                });

            if (!refreshedCountries.length) {
                throw new Error("The country dataset was empty.");
            }

            countries = refreshedCountries;
            status.textContent =
                `Public dataset loaded · ${countries.length} countries with listed capitals`;
        } catch (error) {
            // Keep the built-in list and allow the game to work offline.
            status.textContent =
                `Using built-in offline dataset · ${countries.length} countries available.`;
            console.info("Using offline country data.", error);
        }

        updateRegionCounts();
        $("start").disabled = countries.length === 0;
    }

    // ------------------------------------------------------------
    // 5. Setup screen: region, difficulty and quiz size
    // ------------------------------------------------------------

    function selectRegion(button) {
        region = button.dataset.region;
        $("setup-title").textContent = region;

        // Reset the quiz length whenever the player changes region.
        quizSize = 10;
        document.querySelectorAll(".size").forEach((sizeButton) => {
            sizeButton.classList.toggle("active", sizeButton.dataset.size === "10");
        });

        showScreen("setup");
    }

    function selectMode(button) {
        mode = button.dataset.mode;

        document.querySelectorAll(".mode").forEach((modeButton) => {
            modeButton.classList.toggle("active", modeButton === button);
        });
    }

    function selectQuizSize(button) {
        quizSize = button.dataset.size === "all"
            ? "all"
            : Number(button.dataset.size);

        document.querySelectorAll(".size").forEach((sizeButton) => {
            sizeButton.classList.toggle("active", sizeButton === button);
        });
    }

    // ------------------------------------------------------------
    // 6. Start a quiz and prepare the timer
    // ------------------------------------------------------------

    function startQuiz() {
        const regionCountries = countries.filter((country) =>
            region === "All countries" || country.region === region
        );

        if (!regionCountries.length) {
            $("dataset-status").textContent =
                "No countries are available for this region. Please refresh the page.";
            showScreen("home");
            return;
        }

        currentCategoryCountryCount = regionCountries.length;
        const shuffledCountries = shuffle(regionCountries);
        const requestedCount = quizSize === "all"
            ? shuffledCountries.length
            : Math.min(quizSize, shuffledCountries.length);

        questions = shuffledCountries.slice(0, requestedCount);
        questionIndex = 0;
        score = 0;
        hasAnswered = false;
        quizStartTime = Date.now();

        $("play-region").textContent = region;

        stopTimer();
        $("timer-display").classList.toggle("hidden", !$("timer").checked);

        if ($("timer").checked) {
            timerInterval = setInterval(() => {
                const elapsed = Math.floor((Date.now() - quizStartTime) / 1000);
                $("timer-display").textContent = `Time: ${formatTime(elapsed)}`;
            }, 1000);
        }

        showScreen("play");
        renderQuestion();
    }

    // ------------------------------------------------------------
    // 7. Answer controls for each difficulty
    // ------------------------------------------------------------

    function resetAnswerControls() {
        $("options").innerHTML = "";
        $("options").classList.toggle("hidden", mode !== "easy");
        selectedEasyAnswer = null;

        $("dropdown-answer").classList.toggle("hidden", mode !== "hard");
        $("written").classList.toggle("hidden", mode !== "even-harder");

        $("capital-search").value = "";
        $("capital-search").disabled = false;
        $("capital-search").setAttribute("aria-expanded", "false");
        $("capital-suggestions").innerHTML = "";
        $("capital-suggestions").classList.add("hidden");

        $("typed").value = "";
        $("typed").disabled = false;

        $("answer-action").textContent = "Submit answer";
        $("answer-action").disabled = true;

        $("feedback").textContent = "";
    }

    function renderMultipleChoice(correctCapital) {
        const otherCapitals = shuffle(
            countries.filter((country) =>
                country.capital.toLowerCase() !== correctCapital.toLowerCase()
            )
        )
            .slice(0, 3)
            .map((country) => country.capital);

        shuffle([correctCapital, ...otherCapitals]).forEach((capital) => {
            const button = document.createElement("button");
            button.className = "answer";
            button.type = "button";
            button.setAttribute("aria-pressed", "false");
            button.textContent = capital;
            button.addEventListener("click", () => {
                if (hasAnswered) return;

                // Selecting an option only marks it. The player must press Submit answer.
                selectedEasyAnswer = capital;
                document.querySelectorAll(".answer").forEach((optionButton) => {
                    const isSelected = optionButton === button;
                    optionButton.classList.toggle("selected", isSelected);
                    optionButton.setAttribute("aria-pressed", String(isSelected));
                });
                $("answer-action").disabled = false;
                $("feedback").textContent = "";
            });
            $("options").appendChild(button);
        });
    }

    // Return unique capital names in alphabetical order for Hard mode.
    function getSortedCapitals() {
        const allAcceptedCapitals = countries.flatMap(getAcceptedCapitals);

        return [...new Set(allAcceptedCapitals)]
            .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
    }

    // Filter capital names live as the player types (prefix match).
    function renderCapitalDropdown() {
        const searchInput = $("capital-search");
        const suggestionBox = $("capital-suggestions");
        const query = searchInput.value.trim().toLocaleLowerCase();

        suggestionBox.innerHTML = "";

        // Keep the list closed until the player enters at least one character.
        if (!query) {
            suggestionBox.classList.add("hidden");
            searchInput.setAttribute("aria-expanded", "false");
            return;
        }

        const matches = getSortedCapitals().filter((capital) =>
            capital.toLocaleLowerCase().startsWith(query)
        );

        if (!matches.length) {
            const emptyMessage = document.createElement("div");
            emptyMessage.className = "no-results";
            emptyMessage.textContent = "No matching capitals found.";
            suggestionBox.appendChild(emptyMessage);
        } else {
            matches.slice(0, 30).forEach((capital) => {
                const option = document.createElement("button");
                option.type = "button";
                option.setAttribute("role", "option");
                option.textContent = capital;

                // Select on pointerdown so the input does not lose focus first.
                option.addEventListener("pointerdown", (event) => {
                    event.preventDefault();
                    searchInput.value = capital;
                    $("answer-action").disabled = false;
                    suggestionBox.classList.add("hidden");
                    searchInput.setAttribute("aria-expanded", "false");
                    searchInput.focus();
                });

                suggestionBox.appendChild(option);
            });
        }

        suggestionBox.classList.remove("hidden");
        searchInput.setAttribute("aria-expanded", "true");
    }

    // Enter submits a single exact suggestion; Escape closes the suggestion list.
    function handleCapitalSearchKeydown(event) {
        const suggestionBox = $("capital-suggestions");
        const options = [...suggestionBox.querySelectorAll('button[role="option"]')];

        if (event.key === "Escape") {
            suggestionBox.classList.add("hidden");
            $("capital-search").setAttribute("aria-expanded", "false");
        } else if (event.key === "Enter") {
            event.preventDefault();
            if (options.length === 1) {
                // Enter can complete a unique autocomplete suggestion, but not submit it.
                $("capital-search").value = options[0].textContent;
                suggestionBox.classList.add("hidden");
                $("capital-search").setAttribute("aria-expanded", "false");
            }
            $("answer-action").focus();
        }
    }

    function renderQuestion() {
        hasAnswered = false;
        const question = questions[questionIndex];

        resetAnswerControls();

        // Show the flag emoji beside the country name.
        $("country").textContent = `${flagEmoji(question.code)}  ${question.name}`;

        $("progress").textContent =
            `Progress: ${questionIndex + 1} / ${questions.length}`;
        $("score").textContent = `Score: ${score} / ${questionIndex}`;
        $("progress-fill").style.width =
            `${(questionIndex / questions.length) * 100}%`;

        if (mode === "easy") {
            renderMultipleChoice(question.capital);
        } else if (mode === "hard") {
            renderCapitalDropdown(); // Show live suggestions for capital names.
        }
        // Even Harder intentionally has no dropdown, hints or suggestions.
        // The player must type the capital city from memory.
    }

    // ------------------------------------------------------------
    // 8. Check answers and move to the next question
    // ------------------------------------------------------------

    // A country can have more than one accepted capital. Keep the primary
    // capital in `capital` and list all valid answers in `acceptedCapitals`.
    function getAcceptedCapitals(country) {
        return country.acceptedCapitals?.length
            ? country.acceptedCapitals
            : [country.capital];
    }

    function submitAnswer(value, clickedButton = null) {
        if (hasAnswered) return;

        const question = questions[questionIndex];
        const submittedAnswer = value.trim().toLocaleLowerCase();
        const acceptedAnswers = getAcceptedCapitals(question)
            .map((capital) => capital.toLocaleLowerCase());
        const isCorrect = acceptedAnswers.includes(submittedAnswer);

        hasAnswered = true;

        if (isCorrect) score++;

        stats.played++;
        if (isCorrect) stats.correct++;
        saveStats();

        if (mode === "easy") {
            document.querySelectorAll(".answer").forEach((button) => {
                button.disabled = true;

                if (button.textContent === question.capital) {
                    button.classList.add("correct");
                } else if (button === clickedButton) {
                    button.classList.add("wrong");
                }
            });
        } else if (mode === "hard") {
            $("capital-search").disabled = true;
            $("capital-suggestions").classList.add("hidden");
        } else {
            $("typed").disabled = true;
        }

        const southAfricaExplanation = question.name === "South Africa"
            ? " South Africa has three capitals: Pretoria (executive), Cape Town (legislative) and Bloemfontein (judicial)."
            : "";

        $("feedback").textContent = isCorrect
            ? `✓ Correct! ${value.trim()}.${southAfricaExplanation}`
            : `✕ Accepted answer${acceptedAnswers.length > 1 ? "s" : ""}: ${getAcceptedCapitals(question).join(", ")}.${southAfricaExplanation}`;

        $("feedback").style.color = isCorrect ? "#a6e9b9" : "#ffc0b9";
        $("score").textContent = `Score: ${score} / ${questionIndex + 1}`;

        $("answer-action").textContent = questionIndex === questions.length - 1
            ? "See results →"
            : "Next question →";
        $("answer-action").disabled = false;
    }

    function submitDropdownAnswer() {
        const typedCapital = $("capital-search").value.trim();

        if (!typedCapital) {
            $("feedback").textContent = "Please type or select a capital city first.";
            $("feedback").style.color = "#ffc0b9";
            return;
        }

        $("capital-suggestions").classList.add("hidden");
        $("capital-search").setAttribute("aria-expanded", "false");
        submitAnswer(typedCapital);
    }

    function submitTypedAnswer() {
        const typedCapital = $("typed").value.trim();

        if (!typedCapital) {
            $("feedback").textContent = "Please type an answer first.";
            $("feedback").style.color = "#ffc0b9";
            return;
        }

        submitAnswer(typedCapital);
    }

    function goToNextQuestion() {
        if (!hasAnswered) return;

        questionIndex++;

        if (questionIndex >= questions.length) {
            finishQuiz();
        } else {
            renderQuestion();
        }
    }

    // ------------------------------------------------------------
    // 9. Results screen
    // ------------------------------------------------------------

    function finishQuiz() {
        stopTimer();

        const elapsedMilliseconds = Date.now() - quizStartTime;
        const elapsedSeconds = Math.floor(elapsedMilliseconds / 1000);
        const accuracy = Math.round((score / questions.length) * 100);

        // A badge is new only when this is a perfect, full-category quiz
        // and the player did not already own this category/difficulty badge.
        const previousBadge = getBadgeRecord(region, mode);
        const isPerfectFullCategoryQuiz =
            questions.length === currentCategoryCountryCount && score === questions.length;
        const newlyEarnedBadge = isPerfectFullCategoryQuiz && !previousBadge.achieved;

        stats.games++;
        recordBadgeQuiz(
            region,
            mode,
            questions.length,
            currentCategoryCountryCount,
            score,
            elapsedSeconds,
            elapsedMilliseconds
        );
        saveStats();
        refreshBadgeCollection();

        $("result-score").textContent = `${score} / ${questions.length}`;
        $("result-accuracy").textContent = `${accuracy}%`;
        // Always show the total quiz duration, even when the optional on-question timer is off.
        $("result-time").textContent = formatPreciseTime(elapsedMilliseconds);

        if (accuracy === 100) {
            $("result-message").textContent =
                "Perfect score! You know your capitals inside out.";
        } else if (accuracy >= 75) {
            $("result-message").textContent =
                "Excellent work! Your geography knowledge is impressive.";
        } else if (accuracy >= 50) {
            $("result-message").textContent =
                "Good effort! Keep exploring the world.";
        } else {
            $("result-message").textContent =
                "Keep practising. Every capital you learn counts.";
        }

        // Configure the congratulatory card for the badge tier just unlocked.
        const badgeNotice = $("new-badge-notice");
        const badgeTier = {
            easy: { label: "Bronze", image: "assets/badge-bronze.svg" },
            hard: { label: "Silver", image: "assets/badge-silver.svg" },
            "even-harder": { label: "Gold", image: "assets/badge-gold.svg" }
        }[mode];

        // Show the tier shield whenever the player completes a perfect,
        // full-category quiz. On repeat completions, keep showing the badge
        // without incorrectly claiming that it is newly earned.
        if (isPerfectFullCategoryQuiz && badgeTier) {
            const completedBadge = getBadgeRecord(region, mode);
            const bestTimeMilliseconds = completedBadge.bestTimeMs !== null
                ? completedBadge.bestTimeMs
                : (completedBadge.bestTime === null ? elapsedMilliseconds : completedBadge.bestTime * 1000);

            $("result-badge-image").src = badgeTier.image;
            $("result-badge-image").alt = `${badgeTier.label} badge`;
            $("result-badge-title").textContent = newlyEarnedBadge
                ? `New badge earned: ${badgeTier.label}!`
                : `${badgeTier.label} badge achieved!`;
            $("result-badge-time").textContent = `Best time: ${formatPreciseTime(bestTimeMilliseconds)}`;
            badgeNotice.classList.remove("hidden");
            badgeNotice.classList.remove("badge-shine");

            // Shine only when the badge is unlocked for the first time.
            if (newlyEarnedBadge) {
                void badgeNotice.offsetWidth;
                badgeNotice.classList.add("badge-shine");
            }
        } else {
            badgeNotice.classList.add("hidden");
            badgeNotice.classList.remove("badge-shine");
        }

        $("share-status").textContent = "";
        showScreen("results");
    }

    // Share the completed result using the device's native share sheet where available.
    async function shareResult() {
        const shareText = `I scored ${score}/${questions.length} (${Math.round((score / questions.length) * 100)}%) in Capital Guessr — ${region}, ${mode === "even-harder" ? "Even Harder" : mode[0].toUpperCase() + mode.slice(1)} mode! Can you beat my score?`;
        const shareData = {
            title: "My Capital Guessr result",
            text: shareText,
            url: window.location.href
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
                $("share-status").textContent = "";
            } else if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(`${shareText} ${shareData.url}`);
                $("share-status").textContent = "Result copied. Share it with your friends!";
            } else {
                window.prompt("Copy your result and share it:", `${shareText} ${shareData.url}`);
            }
        } catch (error) {
            // Closing the native share sheet is not an error worth showing.
            if (error.name !== "AbortError") {
                $("share-status").textContent = "Unable to share right now. Please try again.";
            }
        }
    }

    // ------------------------------------------------------------
    // 10. Event listeners: connect the interface to the functions
    // ------------------------------------------------------------

    // Region selection: delegated click handling keeps every category button
    // responsive even if the grid is re-rendered or inner content is clicked.
    $("regions").addEventListener("click", (event) => {
        const regionButton = event.target.closest("button.region");
        if (!regionButton || !$("regions").contains(regionButton)) return;
        selectRegion(regionButton);
    });

    document.querySelectorAll(".mode").forEach((button) => {
        button.addEventListener("click", () => selectMode(button));
    });

    document.querySelectorAll(".size").forEach((button) => {
        button.addEventListener("click", () => selectQuizSize(button));
    });

    $("start").addEventListener("click", startQuiz);
    $("back-home").addEventListener("click", () => showScreen("home"));
    $("quit").addEventListener("click", () => {
        stopTimer();
        showScreen("home");
    });

    $("answer-action").addEventListener("click", () => {
        // The same button submits the current answer, then advances after feedback.
        if (hasAnswered) {
            goToNextQuestion();
            return;
        }

        if (mode === "easy") {
            if (!selectedEasyAnswer) return;
            const selectedButton = [...document.querySelectorAll(".answer")]
                .find((button) => button.textContent === selectedEasyAnswer);
            submitAnswer(selectedEasyAnswer, selectedButton || null);
        } else if (mode === "hard") {
            submitDropdownAnswer();
        } else {
            submitTypedAnswer();
        }
    });

    // Hard mode: refresh the sorted capital suggestions after every keystroke.
    $("capital-search").addEventListener("input", () => {
        renderCapitalDropdown();
        $("answer-action").disabled = !$("capital-search").value.trim();
    });
    $("capital-search").addEventListener("keydown", handleCapitalSearchKeydown);

    $("typed").addEventListener("input", () => {
        $("answer-action").disabled = !$("typed").value.trim();
    });

    $("typed").addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            // Keep submission deliberate: Enter moves focus to the button, not submit.
            event.preventDefault();
            $("answer-action").focus();
        }
    });

    // Back returns to the home/category selection screen; Retry repeats the same setup.
    $("back-home-results").addEventListener("click", () => showScreen("home"));
    $("retry-quiz").addEventListener("click", startQuiz);
    $("share-result").addEventListener("click", shareResult);
    $("view-badges-link").addEventListener("click", (event) => {
        event.preventDefault();
        renderBadges();
        showScreen("badges");
    });
    // The brand at the top-left is the persistent route back to the home screen.
    $("brand-home").addEventListener("click", (event) => {
        event.preventDefault();
        showScreen("home");
    });

    $("nav-stats").addEventListener("click", () => {
        updateStatsDisplay();
        showScreen("stats");
    });

    // Open the dedicated Badges page from the header navigation.
    $("nav-badges").addEventListener("click", () => { renderBadges(); showScreen("badges"); });
    $("badges-home").addEventListener("click", () => showScreen("home"));
    $("badge-detail-back").addEventListener("click", () => { renderBadges(); showScreen("badges"); });

    $("stats-home").addEventListener("click", () => showScreen("home"));

    $("reset-stats").addEventListener("click", () => {
        if (confirm("Reset all your quiz statistics?")) {
            stats = { played: 0, correct: 0, games: 0, badgeProgress: {} };
            saveStats();
        }
    });

    // ------------------------------------------------------------
    // 11. Initial page setup
    // ------------------------------------------------------------

    updateStatsDisplay();
    updateRegionCounts(); // Show fallback country counts immediately.
    loadCountries();      // Refresh the list from the public dataset in the background.
})();
