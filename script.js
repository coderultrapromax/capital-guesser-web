<!DOCTYPE html>
<html lang="en">

<head>
 
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Capital Guesser</title>

<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
 
<!-- Styles are grouped by page area: layout, setup, quiz, results and responsive rules. Button defaults are normalized globally so every screen uses the same visual baseline. -->
<link rel="stylesheet" href="styles.css">

</head>
<body>
<header><a class="brand-home" id="brand-home" href="#" aria-label="Capital Guessr home"><strong>🌐 <span style="color:#a8d6bd">CAPITAL GUESSR</span></strong></a><nav><button id="nav-stats">My Stats</button><button id="nav-badges">Badges</button><!-- External support link opens separately so the quiz stays available. --><a class="nav-link" href="https://buymeacoffee.com/dhirenpatnaik.446" target="_blank" rel="noopener noreferrer" aria-label="Fund this app on Buy Me a Coffee">Fund this app</a></nav></header>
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
  <button class="panel region" data-region="South America"><div class="emoji">🌎</div><strong>South America</strong><small>Explore South America</small></button>
  <button class="panel region" data-region="Oceania"><div class="emoji">🏝️</div><strong>Oceania</strong><small>Discover island nations</small></button>
 </div><p id="dataset-status">Loading public country and capital data…</p>
</section>

<section id="badges" class="setup hidden">
 <button id="badges-home">← Home</button>
 <div class="panel" style="margin-top:22px">
<section class="badges-section" aria-labelledby="badges-title">
 <div class="section-heading"><h2 id="badges-title">My Badges</h2><small>ACHIEVEMENTS</small></div>
 <p class="badges-note">Your category and difficulty badges will be collected here.</p>
 <div class="badges-grid">
  <div class="badge-card"><strong>All countries</strong><div class="badge-levels"><span><i></i>Easy</span><span><i></i>Hard</span><span><i></i>Even Harder</span></div></div>
  <div class="badge-card"><strong>Africa</strong><div class="badge-levels"><span><i></i>Easy</span><span><i></i>Hard</span><span><i></i>Even Harder</span></div></div>
  <div class="badge-card"><strong>Asia</strong><div class="badge-levels"><span><i></i>Easy</span><span><i></i>Hard</span><span><i></i>Even Harder</span></div></div>
  <div class="badge-card"><strong>Europe</strong><div class="badge-levels"><span><i></i>Easy</span><span><i></i>Hard</span><span><i></i>Even Harder</span></div></div>
  <div class="badge-card"><strong>North America</strong><div class="badge-levels"><span><i></i>Easy</span><span><i></i>Hard</span><span><i></i>Even Harder</span></div></div>
  <div class="badge-card"><strong>South America</strong><div class="badge-levels"><span><i></i>Easy</span><span><i></i>Hard</span><span><i></i>Even Harder</span></div></div>
  <div class="badge-card"><strong>Oceania</strong><div class="badge-levels"><span><i></i>Easy</span><span><i></i>Hard</span><span><i></i>Even Harder</span></div></div>
 </div>
</section>
 </div>
</section>

<section id="setup" class="setup hidden"><button id="back-home">← Back to regions</button><div class="panel" style="margin-top:22px"><h2 id="setup-title">All countries</h2><p>Configure your geography challenge.</p><strong>Difficulty</strong><div class="controls"><button class="pill active mode" data-mode="easy">Easy (multiple choice)</button><button class="pill mode" data-mode="hard">Hard (dropdown)</button><button class="pill mode" data-mode="even-harder">Even Harder (no hints)</button></div><strong>Quiz size</strong><div class="controls" id="sizes"><button class="pill active size" data-size="10">10</button><button class="pill size" data-size="20">20</button><button class="pill size" data-size="25">25</button><button class="pill size" data-size="all">All</button></div><label><input type="checkbox" id="timer"> Display timer</label><div class="setup-footer"><button class="action" id="start">Start quiz →</button></div></div></section>
<section id="play" class="play hidden"><button id="quit" style="display:block">← Exit quiz</button><h1 class="serif">capital guesser</h1><strong id="play-region"></strong><div class="meta"><span id="progress">Progress: 1 / 10</span><span id="score">Score: 0 / 0</span></div><div class="progress-track"><div class="progress-fill" id="progress-fill"></div></div><div class="panel question"><div class="question-label">Identify the capital city of</div><div class="country" id="country">🇯🇵 Japan</div><div id="timer-display" class="hidden" style="margin-bottom:15px"></div><div class="answers" id="options"></div><!-- Hard mode autocomplete; Even Harder remains a plain, unsuggested text field. -->
<div class="dropdown-answer hidden" id="dropdown-answer">
  <div class="autocomplete">
    <input id="capital-search" type="text" placeholder="Start typing a capital…" autocomplete="off" spellcheck="false"
      role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="capital-suggestions"
      aria-label="Search capital cities">
    <div id="capital-suggestions" class="suggestions hidden" role="listbox"></div>
  </div>
  <button class="action" id="submit-dropdown">Submit</button>
</div><div class="written hidden" id="written"><input id="typed" type="text" placeholder="Type the capital city…" autocomplete="off" spellcheck="false"><button class="action" id="submit-written">Submit</button></div><div class="feedback" id="feedback"></div><button class="action next hidden" id="next">Next question →</button></div></section>
<section id="results" class="panel result hidden"><div style="font-size:48px">🏆</div><div class="eyebrow">Challenge completed</div><h1 class="serif" style="font-size:48px">Well played!</h1><div class="result-score" id="result-score">8 / 10</div><div id="result-message">Great geography knowledge!</div><div class="result-grid"><div class="stat"><strong id="result-accuracy">80%</strong><span>Accuracy</span></div><div class="stat"><strong id="result-time">—</strong><span>Time taken</span></div></div><button class="action" id="again">Play again →</button> <button class="pill" id="result-home">Home</button></section>
<section id="stats" class="setup hidden"><button id="stats-home">← Home</button><div class="panel" style="margin-top:22px"><h2>My Stats</h2><div class="stats-grid"><div class="stat"><strong id="stat-played">0</strong><span>Questions attempted</span></div><div class="stat"><strong id="stat-correct">0</strong><span>Correct answers</span></div><div class="stat"><strong id="stat-accuracy">0%</strong><span>Accuracy</span></div></div><p id="stat-games">0 quizzes completed</p><button id="reset-stats" style="text-decoration:underline;font-size:12px">Reset stats</button></div></section>
</main>
<script src="script.js" defer></script>
</body>
</html>
