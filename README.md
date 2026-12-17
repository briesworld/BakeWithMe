<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BakeWithMe ♡</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
<div class="app">

  <header class="topbar">
    <a class="brand" href="#" id="brand-home">BakeWithMe ♡</a>
    <div class="top-right">
      <span>✦ <b id="coins">0</b> coins</span>
      <button id="open-settings">⚙</button>
    </div>
  </header>

  <main>
    <section class="screen active" id="menu">
      <div class="menu-scene">
        <div class="window">☀</div>
        <div class="title-plaque">
          <p>A LITTLE KITCHEN ADVENTURE</p>
          <h1>BakeWithMe ♡</h1>
          <p>cook • bake • create</p>
        </div>
        <div class="mascots">
          <figure>
            <img src="assets/puppy.webp" alt="Puppy">
            <figcaption>Puppy</figcaption>
          </figure>
          <figure>
            <img src="assets/bat.webp" alt="Bat">
            <figcaption>Bat</figcaption>
          </figure>
        </div>
        <nav class="menu-buttons">
          <button class="btn primary big" id="play">▶ Play</button>
          <button class="btn light big" id="settings">⚙ Settings</button>
          <button class="btn quiet" id="about">About the game</button>
        </nav>
      </div>
      <p class="tagline">Recipes from around the world, made one cozy step at a time.</p>
    </section>

    <section class="screen" id="characters">
      <div class="heading">
        <p>FIRST, PICK YOUR COOK</p>
        <h2>Who will cook today?</h2>
        <p>Choose one character for your cooking session.</p>
      </div>
      <div class="character-options">
        <button class="character-card" data-character="puppy">
          <span class="check">✓</span>
          <img src="assets/puppy.webp" alt="Puppy">
          <strong>Puppy</strong>
          <small>Fluffy, cheerful and ready to bake!</small>
        </button>
        <button class="character-card" data-character="bat">
          <span class="check">✓</span>
          <img src="assets/bat.webp" alt="Bat">
          <strong>Bat</strong>
          <small>Sweet, curious and ready to create!</small>
        </button>
      </div>
      <div class="actions">
        <button class="btn light" data-go="menu">← Back</button>
        <button class="btn primary" id="to-recipes" disabled>Choose recipes →</button>
      </div>
    </section>

    <section class="screen" id="recipes">
      <div class="heading">
        <p>YOUR LITTLE RECIPE BOOK</p>
        <h2>What shall we make?</h2>
        <p>Choose one or two recipes.</p>
      </div>
      <div class="toolbar">
        <input id="search" placeholder="Find a recipe...">
        <select id="region">
          <option value="all">All regions</option>
        </select>
        <b id="selection-count">0 / 2 selected</b>
      </div>
      <div class="recipe-grid" id="recipe-grid"></div>
      <div class="actions">
        <button class="btn light" data-go="characters">← Back</button>
        <button class="btn primary" id="begin" disabled>Let's cook! →</button>
      </div>
    </section>

    <section class="screen" id="kitchen">
      <div class="kitchen-heading">
        <div>
          <p>TODAY IN THE KITCHEN</p>
          <h2 id="dish-title"></h2>
          <p id="progress"></p>
        </div>
        <button class="btn light" id="leave">✕ Leave kitchen</button>
      </div>

      <div class="room">
        <div class="room-window">☀</div>
        <div class="room-shelf">♡　✿　▤　♡</div>
        <div class="stations">
          <div class="station" data-station="Refrigerator">▯<b>Fridge</b></div>
          <div class="station" data-station="Cabinet">▤<b>Cabinet</b></div>
          <div class="station" data-station="Sink">♧<b>Sink</b></div>
          <div class="station" data-station="Counter">▱<b>Counter</b></div>
          <div class="station" data-station="Stove">♨<b>Stove</b></div>
          <div class="station" data-station="Oven">▣<b>Oven</b></div>
          <div class="station" data-station="Dining table">▱<b>Table</b></div>
        </div>
        <div class="walker" id="walker">
          <img id="cook-img" src="assets/puppy.webp" alt="Your character">
          <span id="cook-name">Puppy</span>
        </div>
      </div>

      <div class="cook-layout">
        <article class="panel">
          <div class="step-meta">
            <span id="step-number">STEP 1</span>
            <span id="station-name">COUNTER</span>
          </div>
          <h3 id="step-title"></h3>
          <p id="step-description"></p>
          <div class="tip" id="tip-box">
            <b>💡 A LITTLE TIP</b>
            <p id="step-tip"></p>
          </div>
          <div class="step-actions">
            <button class="btn light" id="walk">Walk to station</button>
            <button class="btn primary" id="complete" disabled>Complete step ✓</button>
          </div>
          <p id="status" aria-live="polite"></p>
        </article>

        <aside class="panel">
          <h3>Recipe basket</h3>
          <p id="basket-name"></p>
          <ul id="ingredients"></ul>
        </aside>
      </div>
    </section>

    <section class="screen" id="results">
      <div class="result-card">
        <p>FRESH FROM THE KITCHEN</p>
        <h2>Look what you made!</h2>
        <img id="result-img" src="assets/puppy.webp" alt="Your character">
        <div id="finished"></div>
        <p>You earned <b>25 coins</b>!</p>
        <button class="btn primary big" id="home">Back to main menu</button>
      </div>
    </section>
  </main>

  <footer>BAKEWITHME ♡ <span>Cook • Bake • Create</span></footer>
</div>

<div class="modal-bg" id="settings-modal" hidden>
  <section class="modal">
    <button class="close" data-close="settings-modal">×</button>
    <h2>Settings ⚙</h2>
    <label>Cooking tips <input type="checkbox" id="tips-toggle" checked></label>
    <label>Reduced animations <input type="checkbox" id="motion-toggle"></label>
    <button class="btn primary" data-close="settings-modal">Done</button>
  </section>
</div>

<div class="modal-bg" id="about-modal" hidden>
  <section class="modal">
    <button class="close" data-close="about-modal">×</button>
    <h2>Welcome to BakeWithMe!</h2>
    <p>Choose your character, explore recipes from around the world and create delicious dishes in your cozy kitchen.</p>
    <button class="btn primary" data-close="about-modal">Lovely!</button>
  </section>
</div>

<script src="script.js"></script>
</body>
</html>
