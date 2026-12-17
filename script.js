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
