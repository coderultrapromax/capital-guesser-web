<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Capital Guesser</title>

<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">

<!-- Styles are grouped by page area: layout, setup, quiz, results and responsive rules. -->
<link rel="stylesheet" href="styles.css">
</head>
<body>
<header>
  <a class="brand-home" id="brand-home" href="#" aria-label="Capital Guessr home">
    <strong>🌐 <span style="color:#a8d6bd">CAPITAL GUESSR</span></strong>
  </a>
  <nav>
    <button id="nav-stats">My Stats</button>
    <button id="nav-badges">Badges</button>
    <!-- Opens the dedicated support page instead of sending visitors straight to Buy Me a Coffee. -->
    <a class="nav-link" href="fund.html" aria-label="Fund this app">Fund this app</a>
  </nav>
</header>
<main>
<section id="home">
 <div class="hero"><div class="eyebrow">How well do you know the world?</div><h1 class="serif">capital guesser</h1><p>Test your geography knowledge. Match countries with their capitals, explore continents and challenge yourself to get a perfect score.</p></div>
 <div class="panel summary"><h2>🏆 Your geography challenge</h2><p>Choose a region, pick your quiz size and see how many capitals you know.</p><div class="stats-grid"><div class="stat"><strong id="home-played">0</strong><span>Played</span></div><div class="stat"><strong id="home-correct">0</strong><span>Correct</span></div><div class="stat"><strong id="home-accuracy">0%</strong><span>Accuracy</span></div></div></div>
 <div class="section-heading"><h2>Choose your region</h2><small>QUIZ CATEGORIES</small></div>
 <div class="regions" id="regions">
  <button class="panel region" data-region="All countries"><div class="emoji">🌍</div><strong>All countries</strong><small>Explore the world</small></button>
  <button class="panel region" data-region="Africa"><div class="emoji">🌍</div><strong>Africa</strong><small>Discover African capitals</small></button>
  <button class="panel region" data-region="Asia"><div class="emoji">🌏</div><strong>Asia</strong><small>Explore Asian capitals</small></button>
  <button class="panel region" data-region="Europe"><div class="emoji">🏰</div><strong>Europe</strong><small>Explore European capitals</small></button>
  <button class="panel region" data-region="North America"><div class="emoji">🌎</div><strong>North America</strong><small>Discover North America</small></button>
  <button class="panel region" data-region="South America"><div class="emoji">🌎</div><strong>South America</strong><small>Explore South American capitals</small></button>
  <button class="panel region" data-region="Oceania"><div class="emoji">🏝️</div><strong>Oceania</strong><small>Discover island nations</small></button>
 </div><p id="dataset-status">Loading public country and capital data…</p>
</section>
<section id="badges" class="setup hidden">
  <button id="badges-home">← Home</button>
  <div class="panel" style="margin-top:22px">
    <section class="badges-section" aria-labelledby="badges-title">
      <div class="section-heading"><h2 id="badges-title">My Badges</h2><small>ACHIEVEMENTS</small></div>
      <p class="badges-note">Your category and difficulty badges will be collected here.</p>
      <div class="badges-grid" id="badges-grid"></div>
    </section>
  </div>
</section>
<section id="badge-detail" class="setup hidden">
  <button id="badge-detail-back">← Back to badges</button>
  <div class="panel badge-detail-panel" style="margin-top:22px">
    <div class="badge-detail-art"><img id="detail-badge-image" src="assets/empty-shield.png" alt="Badge shield"></div>
    <div class="eyebrow">BADGE DETAILS</div>
    <h2 id="detail-badge-title">Africa · Easy</h2>
    <p id="detail-badge-status" class="badge-status">Not yet achieved</p>
    <div class="badge-detail-stats">
      <div class="stat"><strong id="detail-completions">0</strong><span>Completed quizzes</span></div>
      <div class="stat"><strong id="detail-best-time">—</strong><span>Best time</span></div>
    </div>
    <div class="badge-reason">
      <h3>Achievement criteria</h3>
      <p id="detail-badge-reason">Answer every question correctly in a complete category quiz to earn this badge.</p>
    </div>
  </div>
</section>
<section id="setup" class="setup hidden">
  <button id="back-home">← Back to regions</button>
  <div class="panel" style="margin-top:22px">
    <h2 id="setup-title">All countries</h2><p>Configure your geography challenge.</p>
    <strong>Difficulty</strong>
    <div class="controls">
      <button class="pill active mode" data-mode="easy">Easy (multiple choice)</button>
      <button class="pill mode" data-mode="hard">Hard (dropdown)</button>
      <button class="pill mode" data-mode="even-harder">Even Harder (no hints)</button>
    </div>
    <strong>Quiz size</strong>
    <div class="controls" id="sizes">
      <button class="pill active size" data-size="10">10</button>
      <button class="pill size" data-size="20">20</button>
      <button class="pill size" data-size="25">25</button>
      <button class="pill size" data-size="all">All</button>
    </div>
    <label><input type="checkbox" id="timer"> Display timer</label>
    <div class="setup-footer"><button class="action" id="start">Start quiz →</button></div>
  </div>
</section>
<section id="play" class="play hidden">
  <button id="quit" style="display:block">← Exit quiz</button>
  <h1 class="serif">capital guesser</h1><strong id="play-region"></strong>
  <div class="meta"><span id="progress">Progress: 1 / 10</span><span id="score">Score: 0 / 0</span></div>
  <div class="progress-track"><div class="progress-fill" id="progress-fill"></div></div>
  <div class="panel question">
    <div class="question-label">Identify the capital city of</div>
    <div class="country" id="country">🇯🇵 Japan</div>
    <div id="timer-display" class="hidden" style="margin-bottom:15px"></div>
    <div class="answers" id="options"></div>
    <div class="dropdown-answer hidden" id="dropdown-answer">
      <div class="autocomplete">
        <input id="capital-search" type="text" placeholder="Start typing a capital…" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="capital-suggestions" aria-label="Search capital cities">
        <div id="capital-suggestions" class="suggestions hidden" role="listbox"></div>
      </div>
      <button class="action" id="submit-dropdown">Submit</button>
    </div>
    <div class="written hidden" id="written">
      <input id="typed" type="text" placeholder="Type the capital city…" autocomplete="off" spellcheck="false">
      <button class="action" id="submit-written">Submit</button>
    </div>
    <div class="feedback" id="feedback"></div>
    <button class="action next hidden" id="next">Next question →</button>
  </div>
</section>
<section id="results" class="panel result hidden">
  <div class="result-trophy" aria-hidden="true">🏆</div>
  <div class="eyebrow">Challenge completed</div>
  <h1 class="serif result-heading">Well played!</h1>
  <!-- The badge is the visual highlight when a perfect full-category quiz is completed. -->
  <div id="new-badge-notice" class="new-badge-notice hidden" role="status" aria-live="polite">
    <img id="result-badge-image" src="assets/badge-bronze.svg" alt="Earned badge">
    <strong id="result-badge-title">New badge earned: Bronze!</strong>
    <span id="result-badge-time">Best time: 00:00.000</span>
    <a href="#" id="view-badges-link">View your badges</a>
  </div>

  <div class="result-score" id="result-score">8 / 10</div>
  <div id="result-message">Great geography knowledge!</div>
  <div class="result-grid">
    <div class="stat"><strong id="result-accuracy">80%</strong><span>Accuracy</span></div>
    <div class="stat"><strong id="result-time">00:00.000</strong><span>Time taken</span></div>
  </div>

  <div class="result-actions">
    <button class="action" id="back-home-results">← Back</button>
    <button class="action" id="retry-quiz">Retry ↻</button>
    <button class="action share-button" id="share-result">Share ↗</button>
  </div>
  <span id="share-status" class="share-status" aria-live="polite"></span>

  <div class="result-support">
    <strong>Help us stay ad-free!</strong>
    <a class="coffee-button" href="https://buymeacoffee.com/dhirenpatnaik.446" target="_blank" rel="noopener noreferrer">☕ Buy me a coffee!</a>
  </div>
</section>
<section id="stats" class="setup hidden">
  <button id="stats-home">← Home</button>
  <div class="panel" style="margin-top:22px">
    <h2>My Stats</h2>
    <div class="stats-grid">
      <div class="stat"><strong id="stat-played">0</strong><span>Questions attempted</span></div>
      <div class="stat"><strong id="stat-correct">0</strong><span>Correct answers</span></div>
      <div class="stat"><strong id="stat-accuracy">0%</strong><span>Accuracy</span></div>
    </div>
    <p id="stat-games">0 quizzes completed</p>
    <button id="reset-stats" style="text-decoration:underline;font-size:12px">Reset stats</button>
  </div>
</section>
</main>
<script src="script.js" defer></script>
</body>
</html>
