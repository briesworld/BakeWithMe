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
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap');

:root {
  --pink: #E1A0A8;
  --rose: #E7C3C3;
  --cream: #F8F2DC;
  --sage: #A3A276;
  --brown: #7A685A;
  --white: #fffdf8;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background: var(--cream);
  color: var(--brown);
  font-family: 'Nunito', sans-serif;
}

button, input, select {
  font: inherit;
}

button {
  cursor: pointer;
  border: none;
}

.app {
  max-width: 1200px;
  margin: auto;
  padding: 20px;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 25px;
  background: var(--white);
  border-radius: 18px;
  margin-bottom: 25px;
}

.brand {
  color: var(--brown);
  text-decoration: none;
  font-size: 25px;
  font-weight: 900;
}

.top-right {
  display: flex;
  gap: 20px;
  align-items: center;
}

.top-right button {
  background: var(--rose);
  border-radius: 50%;
  padding: 10px 14px;
  color: var(--brown);
}

.screen {
  display: none;
  animation: fade .4s ease;
}

.screen.active {
  display: block;
}

@keyframes fade {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.menu-scene {
  position: relative;
  overflow: hidden;
  min-height: 570px;
  background: var(--rose);
  border: 8px solid var(--white);
  border-radius: 30px;
  padding: 35px;
  text-align: center;
}

.window {
  position: absolute;
  top: 20px;
  right: 30px;
  width: 120px;
  height: 130px;
  border: 8px solid var(--white);
  border-radius: 50px 50px 5px 5px;
  background: #f8e8c9;
  font-size: 45px;
  padding: 15px;
}

.title-plaque {
  position: relative;
  z-index: 1;
  margin: 45px auto 10px;
  max-width: 520px;
  padding: 25px;
  background: var(--cream);
  border: 4px solid var(--white);
  border-radius: 25px;
}

.title-plaque h1 {
  font-size: clamp(35px, 7vw, 65px);
  color: var(--brown);
}

.title-plaque p {
  font-weight: 800;
  letter-spacing: 2px;
}

.mascots {
  display: flex;
  justify-content: center;
  gap: 45px;
  margin: 20px 0;
}

.mascots img {
  width: 150px;
  height: 150px;
  object-fit: contain;
  transition: transform .3s;
}

.mascots img:hover {
  transform: translateY(-8px) rotate(-5deg);
}

.mascots figcaption {
  font-weight: 900;
  font-size: 18px;
}

.menu-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 280px;
  margin: 15px auto;
}

.btn {
  padding: 12px 22px;
  border-radius: 13px;
  font-weight: 900;
  transition: .2s;
}

.btn:hover {
  transform: translateY(-3px);
  filter: brightness(.97);
}

.btn:disabled {
  opacity: .45;
  cursor: not-allowed;
  transform: none;
}

.primary {
  background: var(--pink);
  color: white;
}

.light {
  background: var(--white);
  color: var(--brown);
  border: 2px solid var(--rose);
}

.quiet {
  background: transparent;
  color: var(--brown);
}

.big {
  font-size: 19px;
  padding: 15px;
}

.tagline, footer {
  text-align: center;
  padding: 20px;
  font-weight: 800;
}

.heading {
  text-align: center;
  padding: 30px 10px;
}

.heading h2, .kitchen-heading h2 {
  font-size: 35px;
}

.heading p:first-child, .eyebrow {
  color: var(--sage);
  font-weight: 900;
  letter-spacing: 2px;
}

.character-options {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 25px;
  margin: 25px;
}

.character-card {
  position: relative;
  width: 260px;
  padding: 25px;
  background: var(--white);
  color: var(--brown);
  border: 4px solid transparent;
  border-radius: 25px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.character-card img {
  width: 175px;
  height: 175px;
  object-fit: contain;
}

.character-card strong {
  font-size: 24px;
}

.character-card small {
  font-size: 13px;
}

.character-card.selected {
  border-color: var(--pink);
  background: #fff1f0;
}

.check {
  display: none;
  position: absolute;
  top: 10px;
  right: 15px;
  background: var(--sage);
  color: white;
  border-radius: 50%;
  padding: 6px 10px;
}

.selected .check {
  display: block;
}

.actions {
  display: flex;
  justify-content: center;
  gap: 15px;
  padding: 25px;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 15px;
  margin: 20px;
}

.toolbar input, .toolbar select {
  border: 2px solid var(--rose);
  border-radius: 12px;
  background: white;
  color: var(--brown);
  padding: 12px;
}

.recipe-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 18px;
}

.recipe-card {
  position: relative;
  padding: 22px;
  background: var(--white);
  color: var(--brown);
  border: 3px solid transparent;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
}

.recipe-card.selected {
  border-color: var(--pink);
  background: #fff1f0;
}

.recipe-card .emoji {
  font-size: 45px;
}

.recipe-card strong {
  font-size: 18px;
}

.recipe-card small {
  font-size: 12px;
}

.tick {
  color: var(--sage);
  font-weight: 900;
}

.kitchen-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin: 25px 0;
}

.room {
  position: relative;
  height: 370px;
  overflow: hidden;
  border: 7px solid white;
  border-radius: 25px;
  background: linear-gradient(#e7c3c3 0 65%, #a3a276 65%);
}

.room-window {
  position: absolute;
  top: 20px;
  left: 40%;
  width: 130px;
  height: 115px;
  border: 7px solid white;
  border-radius: 12px;
  background: #f8f2dc;
  text-align: center;
  font-size: 40px;
}

.room-shelf {
  position: absolute;
  top: 155px;
  left: 15%;
  right: 15%;
  text-align: center;
  background: var(--brown);
  color: white;
  border-radius: 8px;
  padding: 8px;
}

.stations {
  position: absolute;
  bottom: 55px;
  left: 2%;
  right: 2%;
  display: flex;
  justify-content: space-around;
  gap: 5px;
}

.station {
  background: var(--cream);
  border: 3px solid white;
  border-radius: 10px;
  width: 13%;
  min-height: 90px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-size: 30px;
  transition: .2s;
}

.station b {
  font-size: 10px;
}

.station.active {
  border-color: var(--pink);
  background: white;
  transform: translateY(-8px);
}

.walker {
  position: absolute;
  bottom: 2px;
  left: 49%;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: left 1s ease;
  z-index: 2;
}

.walker img {
  width: 85px;
  height: 85px;
  object-fit: contain;
}

.walker span {
  background: white;
  border-radius: 10px;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 900;
}

.walking img {
  animation: bounce .25s infinite alternate;
}

@keyframes bounce {
  to { transform: translateY(-8px); }
}

.cook-layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  margin-top: 25px;
}

.panel, .result-card, .modal {
  background: var(--white);
  padding: 25px;
  border-radius: 20px;
}

.step-meta {
  display: flex;
  justify-content: space-between;
  color: var(--sage);
  font-weight: 900;
}

.panel h3 {
  margin: 15px 0;
  font-size: 23px;
}

.panel p {
  line-height: 1.7;
}

.tip {
  background: #f1efdc;
  border-left: 5px solid var(--sage);
  border-radius: 10px;
  padding: 15px;
  margin: 20px 0;
}

.tip p {
  margin-top: 7px;
}

.step-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.panel li {
  margin: 12px 0 12px 20px;
}

.result-card {
  text-align: center;
  max-width: 600px;
  margin: 35px auto;
}

.result-card img {
  width: 180px;
  height: 180px;
  object-fit: contain;
}

#finished {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 20px;
  font-weight: 900;
}

.modal-bg {
  position: fixed;
  inset: 0;
  z-index: 10;
  background: #7a685a88;
  display: grid;
  place-items: center;
  padding: 20px;
}

.modal-bg[hidden] {
  display: none;
}

.modal {
  position: relative;
  width: min(100%, 420px);
}

.modal label {
  display: flex;
  justify-content: space-between;
  margin: 20px 0;
}

.close {
  position: absolute;
  top: 10px;
  right: 15px;
  background: none;
  font-size: 27px;
  color: var(--brown);
}

@media(max-width:650px) {
  .app { padding: 8px; }
  .menu-scene { padding: 15px; }
  .window { width: 75px; height: 85px; }
  .mascots img { width: 110px; height: 110px; }
  .cook-layout { grid-template-columns: 1fr; }
  .station { font-size: 20px; min-height: 75px; }
  .station b { font-size: 8px; }
  .kitchen-heading { flex-wrap: wrap; }
  .room { height: 320px; }
}

.reduce-motion *, .reduce-motion *::before, .reduce-motion *::after {
  animation-duration: .01ms !important;
  transition-duration: .01ms !important;
}
// BAKEWITHME ♡ GAME JAVASCRIPT

const recipes = [
  {
    id: "mochi",
    name: "Strawberry Mochi",
    region: "East Asia",
    country: "Japan",
    emoji: "🍓",
    time: "35 minutes",
    ingredients: ["Rice flour", "Sugar", "Water", "Cornstarch", "Strawberries"],
    steps: [
      ["Sink", "Wash the strawberries", "Rinse your strawberries and gently dry them.", "Dry fruit well before wrapping it."],
      ["Cabinet", "Gather ingredients", "Measure your rice flour, sugar and cornstarch.", "Rice flour gives mochi its chewy texture."],
      ["Counter", "Mix the dough", "Mix rice flour, sugar and water until smooth.", "Mix until there are no dry flour pockets."],
      ["Stove", "Cook the dough", "With adult supervision, stir the mixture until thick.", "Keep stirring so the mixture heats evenly."],
      ["Counter", "Shape your mochi", "Let the dough cool before wrapping it around strawberries.", "Dust your hands with cornstarch to reduce sticking."],
      ["Dining table", "Serve your mochi", "Arrange your finished mochi on a plate.", "Mochi is chewy. Take small bites and chew carefully."]
    ]
  },
  {
    id: "hotteok",
    name: "Korean Hotteok",
    region: "East Asia",
    country: "South Korea",
    emoji: "🥞",
    time: "30 minutes",
    ingredients: ["Flour", "Yeast", "Water", "Brown sugar", "Cinnamon", "Nuts"],
    steps: [
      ["Cabinet", "Gather ingredients", "Measure the flour, yeast, sugar and cinnamon.", "Hotteok is a popular Korean street snack."],
      ["Counter", "Make the dough", "Combine flour, yeast and warm water.", "Use warm, not hot, water."],
      ["Counter", "Let the dough rise", "Cover the dough and let it become puffy.", "Resting helps yeast make the dough airy."],
      ["Counter", "Prepare filling", "Mix brown sugar, cinnamon and chopped nuts.", "Keep the filling in the middle."],
      ["Stove", "Cook hotteok", "With adult supervision, cook until golden.", "The filling becomes extremely hot. Allow it to cool."],
      ["Dining table", "Serve", "Place your hotteok on a serving plate.", "Hotteok tastes lovely while slightly warm."]
    ]
  },
  {
    id: "tarts",
    name: "Chinese Egg Tarts",
    region: "East Asia",
    country: "China / Hong Kong",
    emoji: "🥧",
    time: "45 minutes",
    ingredients: ["Tart shells", "Eggs", "Milk", "Sugar", "Vanilla"],
    steps: [
      ["Refrigerator", "Collect ingredients", "Gather your eggs, milk and pastry shells.", "Keep chilled ingredients refrigerated until needed."],
      ["Counter", "Mix custard", "Whisk eggs, milk and sugar together.", "Whisk gently to avoid too many bubbles."],
      ["Counter", "Fill tart shells", "Carefully pour custard into the shells.", "Leave a little room at the top."],
      ["Oven", "Bake the tarts", "Ask an adult to bake until the custard is set.", "Follow a trusted recipe for baking temperature and time."],
      ["Dining table", "Serve your tarts", "Let your egg tarts cool before serving.", "Custard stays hot inside after baking."]
    ]
  },
  {
    id: "madeleines",
    name: "French Madeleines",
    region: "Europe",
    country: "France",
    emoji: "🐚",
    time: "30 minutes",
    ingredients: ["Butter", "Eggs", "Sugar", "Flour", "Baking powder", "Lemon"],
    steps: [
      ["Counter", "Prepare the batter", "Mix eggs and sugar, then fold in flour.", "Fold gently to keep the batter light."],
      ["Stove", "Melt butter", "With adult supervision, melt the butter.", "Allow the butter to cool before adding it."],
      ["Counter", "Finish the batter", "Add butter and lemon zest.", "Lemon adds a fresh flavor."],
      ["Refrigerator", "Chill the batter", "Cover and refrigerate the mixture.", "Chilling helps madeleines keep their shape."],
      ["Oven", "Bake your madeleines", "Ask an adult to bake until lightly golden.", "Watch the edges to avoid overbaking."],
      ["Dining table", "Serve", "Arrange your little cakes on a plate.", "Madeleines pair nicely with tea."]
    ]
  },
  {
    id: "brigadeiro",
    name: "Brazilian Brigadeiros",
    region: "South America",
    country: "Brazil",
    emoji: "🍫",
    time: "25 minutes",
    ingredients: ["Condensed milk", "Cocoa powder", "Butter", "Chocolate sprinkles"],
    steps: [
      ["Cabinet", "Gather ingredients", "Measure your condensed milk and cocoa.", "Brigadeiros are popular Brazilian celebration sweets."],
      ["Counter", "Mix chocolate", "Combine condensed milk and cocoa.", "Mix before heating to prevent lumps."],
      ["Stove", "Cook the mixture", "With adult supervision, stir until thick.", "Let an adult handle the hot saucepan."],
      ["Refrigerator", "Cool the mixture", "Cool completely, then refrigerate until firm.", "The mixture must be cool before rolling."],
      ["Counter", "Decorate", "Roll into balls and add chocolate sprinkles.", "Sprinkles make a pretty finishing touch."],
      ["Dining table", "Serve", "Arrange your brigadeiros in paper cups.", "Small portions make lovely party treats."]
    ]
  },
  {
    id: "puffpuff",
    name: "Nigerian Puff-Puff",
    region: "Africa",
    country: "Nigeria",
    emoji: "🍩",
    time: "1 hour",
    ingredients: ["Flour", "Yeast", "Sugar", "Water", "Nutmeg"],
    steps: [
      ["Cabinet", "Gather ingredients", "Measure flour, yeast, sugar and nutmeg.", "Puff-puff is enjoyed in Nigeria and West Africa."],
      ["Counter", "Mix batter", "Combine the ingredients with warm water.", "The batter should be thick and sticky."],
      ["Counter", "Let batter rise", "Cover and let the batter become bubbly.", "Yeast helps the batter become airy."],
      ["Stove", "Cook puff-puff", "An adult must handle frying and hot oil.", "Stay away from hot oil to prevent burns."],
      ["Dining table", "Serve", "Allow the puff-puff to cool before serving.", "Make sure the centers have cooled too."]
    ]
  },
  {
    id: "alfajores",
    name: "Argentinian Alfajores",
    region: "South America",
    country: "Argentina",
    emoji: "🍪",
    time: "50 minutes",
    ingredients: ["Cornstarch", "Flour", "Butter", "Sugar", "Egg yolks", "Dulce de leche"],
    steps: [
      ["Cabinet", "Measure ingredients", "Measure flour, cornstarch and sugar.", "Cornstarch makes the cookies delicate."],
      ["Counter", "Make cookie dough", "Mix butter, sugar, egg yolks and dry ingredients.", "Mix only until the dough comes together."],
      ["Counter", "Shape cookies", "Cut matching cookie rounds.", "Make pairs of similar sizes."],
      ["Oven", "Bake cookies", "Ask an adult to bake until set.", "Alfajores are usually pale rather than deeply browned."],
      ["Counter", "Add filling", "Once cool, sandwich cookies with dulce de leche.", "Wait until cookies are completely cool."],
      ["Dining table", "Serve", "Arrange your cookies on a pretty plate.", "Enjoy your homemade alfajores!"]
    ]
  },
  {
    id: "pancakes",
    name: "Blueberry Pancakes",
    region: "North America",
    country: "United States",
    emoji: "🫐",
    time: "20 minutes",
    ingredients: ["Flour", "Milk", "Egg", "Baking powder", "Sugar", "Blueberries"],
    steps: [
      ["Refrigerator", "Gather ingredients", "Collect milk, egg and blueberries.", "Check your berries before using them."],
      ["Sink", "Wash blueberries", "Rinse blueberries under cool running water.", "Dry them gently."],
      ["Cabinet", "Measure ingredients", "Measure flour, baking powder and sugar.", "Accurate measuring helps pancakes cook evenly."],
      ["Counter", "Mix batter", "Combine wet and dry ingredients, then fold in berries.", "Do not overmix your batter."],
      ["Stove", "Cook pancakes", "With adult supervision, cook until golden and cooked through.", "Medium heat helps the centers cook properly."],
      ["Dining table", "Serve breakfast", "Stack your pancakes and add toppings.", "Let them cool a little before eating."]
    ]
  },
  {
    id: "tiramisu",
    name: "Italian Tiramisu Cups",
    region: "Europe",
    country: "Italy",
    emoji: "☕",
    time: "25 minutes + chilling",
    ingredients: ["Mascarpone", "Cream", "Sugar", "Ladyfingers", "Cooled coffee", "Cocoa"],
    steps: [
      ["Refrigerator", "Chill ingredients", "Keep mascarpone and cream chilled.", "Cold cream whips more easily."],
      ["Counter", "Make cream", "Whip cream and sugar, then fold in mascarpone.", "Fold gently to keep it airy."],
      ["Counter", "Prepare biscuits", "Briefly dip ladyfingers in cooled coffee.", "A quick dip is enough."],
      ["Counter", "Layer your cups", "Add biscuits and cream in layers.", "Clear cups show off the layers."],
      ["Refrigerator", "Chill dessert", "Cover and refrigerate until set.", "Chilling helps the layers settle."],
      ["Dining table", "Finish and serve", "Dust with cocoa powder.", "Add cocoa just before serving."]
    ]
  }
];

const $ = id => document.getElementById(id);

const state = {
  character: null,
  selected: [],
  recipeIndex: 0,
  stepIndex: 0,
  coins: 0,
  walked: false,
  tips: true,
  reducedMotion: false
};

const characters = {
  puppy: {name: "Puppy", img: "assets/puppy.webp"},
  bat: {name: "Bat", img: "assets/bat.webp"}
};

function show(screen) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $(screen).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: state.reducedMotion ? "auto" : "smooth"
  });
}

function modal(id, open) {
  $(id).hidden = !open;
}

// MAIN MENU

$("play").onclick = () => show("characters");

$("settings").onclick =
$("open-settings").onclick = () => modal("settings-modal", true);

$("about").onclick = () => modal("about-modal", true);

$("brand-home").onclick = event => {
  event.preventDefault();
  show("menu");
};

document.querySelectorAll("[data-close]").forEach(button => {
  button.onclick = () => modal(button.dataset.close, false);
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.onclick = () => show(button.dataset.go);
});

// SETTINGS

$("tips-toggle").onchange = event => {
  state.tips = event.target.checked;
  $("tip-box").hidden = !state.tips;
};

$("motion-toggle").onchange = event => {
  state.reducedMotion = event.target.checked;
  document.body.classList.toggle("reduce-motion", state.reducedMotion);
};

// CHARACTER SELECTION

document.querySelectorAll(".character-card").forEach(card => {
  card.onclick = () => {
    document.querySelectorAll(".character-card").forEach(c =>
      c.classList.remove("selected")
    );

    card.classList.add("selected");
    state.character = card.dataset.character;
    $("to-recipes").disabled = false;
  };
});

$("to-recipes").onclick = () => {
  state.selected = [];
  renderRecipes();
  show("recipes");
};

// RECIPE SELECTION

const regions = [...new Set(recipes.map(r => r.region))];

$("region").innerHTML += regions.map(region =>
  `<option value="${region}">${region}</option>`
).join("");

function renderRecipes() {
  const query = $("search").value.toLowerCase();
  const region = $("region").value;

  const filtered = recipes.filter(recipe =>
    (recipe.name + recipe.country + recipe.region)
      .toLowerCase().includes(query) &&
    (region === "all" || recipe.region === region)
  );

  $("recipe-grid").innerHTML = filtered.map(recipe => {
    const selected = state.selected.includes(recipe.id);

    return `
      <button class="recipe-card ${selected ? "selected" : ""}"
        data-id="${recipe.id}">
        <span class="tick">${selected ? "✓ SELECTED" : ""}</span>
        <span class="emoji">${recipe.emoji}</span>
        <strong>${recipe.name}</strong>
        <small>${recipe.country} · ${recipe.time}</small>
        <small>${recipe.region}</small>
      </button>
    `;
  }).join("") || "<p>No recipes found!</p>";

  document.querySelectorAll(".recipe-card").forEach(card => {
    card.onclick = () => toggleRecipe(card.dataset.id);
  });

  updateCount();
}

function toggleRecipe(id) {
  if (state.selected.includes(id)) {
    state.selected = state.selected.filter(x => x !== id);
  } else if (state.selected.length < 2) {
    state.selected.push(id);
  } else {
    $("selection-count").textContent = "Maximum of 2 recipes!";
    return;
  }

  renderRecipes();
}

function updateCount() {
  $("selection-count").textContent =
    `${state.selected.length} / 2 selected`;

  $("begin").disabled = state.selected.length === 0;
}

$("search").oninput = renderRecipes;
$("region").onchange = renderRecipes;

// COOKING GAME

function currentRecipe() {
  return recipes.find(r => r.id === state.selected[state.recipeIndex]);
}

function currentStep() {
  return currentRecipe().steps[state.stepIndex];
}

$("begin").onclick = () => {
  state.recipeIndex = 0;
  startRecipe();
  show("kitchen");
};

function startRecipe() {
  state.stepIndex = 0;

  const character = characters[state.character];

  $("cook-img").src = character.img;
  $("cook-name").textContent = character.name;
  $("result-img").src = character.img;

  renderStep();
}

function renderStep() {
  const recipe = currentRecipe();
  const step = currentStep();

  state.walked = false;

  $("dish-title").textContent =
    recipe.emoji + " " + recipe.name;

  $("progress").textContent =
    `Recipe ${state.recipeIndex + 1} of ${state.selected.length}
     · Step ${state.stepIndex + 1} of ${recipe.steps.length}`;

  $("basket-name").textContent = recipe.name;

  $("step-number").textContent = "STEP " + (state.stepIndex + 1);
  $("station-name").textContent = step[0].toUpperCase();
  $("step-title").textContent = step[1];
  $("step-description").textContent = step[2];
  $("step-tip").textContent = step[3];

  $("tip-box").hidden = !state.tips;

  $("ingredients").innerHTML = recipe.ingredients
    .map(item => `<li>${item}</li>`)
    .join("");

  $("status").textContent =
    `${characters[state.character].name} is ready to visit the ${step[0]}.`;

  $("walk").disabled = false;
  $("walk").textContent = "Walk to station";
  $("complete").disabled = true;

  document.querySelectorAll(".station").forEach(station => {
    station.classList.toggle(
      "active",
      station.dataset.station === step[0]
    );
  });

  moveTo(step[0], false);
}

// CHARACTER WALKING CUTSCENES

function moveTo(station, animate) {
  const positions = {
    Refrigerator: 7,
    Cabinet: 21,
    Sink: 35,
    Counter: 49,
    Stove: 63,
    Oven: 77,
    "Dining table": 88
  };

  const walker = $("walker");

  if (animate && !state.reducedMotion) {
    walker.classList.add("walking");
  }

  walker.style.left = (positions[station] || 49) + "%";

  if (animate) {
    setTimeout(() => {
      walker.classList.remove("walking");
      state.walked = true;

      $("status").textContent =
        `${characters[state.character].name} arrived at the ${station}!`;

      $("complete").disabled = false;
      $("walk").disabled = true;
      $("walk").textContent = "Arrived ✓";

    }, state.reducedMotion ? 0 : 1150);
  }
}

$("walk").onclick = () => {
  $("status").textContent =
    `${characters[state.character].name} is walking...`;

  moveTo(currentStep()[0], true);
};

// COMPLETE COOKING STEP

$("complete").onclick = () => {
  if (!state.walked) return;

  const recipe = currentRecipe();

  if (state.stepIndex < recipe.steps.length - 1) {
    state.stepIndex++;
    renderStep();

  } else if (state.recipeIndex < state.selected.length - 1) {
    state.recipeIndex++;
    startRecipe();

  } else {
    finishGame();
  }
};

// REWARDS AND FINISH SCREEN

function finishGame() {
  state.coins += 25;

  $("coins").textContent = state.coins;

  $("finished").innerHTML = state.selected.map(id => {
    const recipe = recipes.find(r => r.id === id);
    return `<span>${recipe.emoji} ${recipe.name}</span>`;
  }).join("");

  show("results");
}

// LEAVING THE KITCHEN

$("leave").onclick = () => {
  if (confirm("Leave the kitchen? Your cooking progress will be lost.")) {
    state.selected = [];
    show("menu");
  }
};

// RETURN HOME

$("home").onclick = () => {
  state.selected = [];
  state.character = null;

  document.querySelectorAll(".character-card").forEach(card =>
    card.classList.remove("selected")
  );

  $("to-recipes").disabled = true;

  show("menu");
};

// START GAME

renderRecipes();
