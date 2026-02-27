// ==========================
// RECIPE DATA
// ==========================

const recipes = [
  { id: 1, title: "Spaghetti Carbonara", time: 25, difficulty: "easy", description: "Classic Italian pasta with eggs and cheese.", category: "pasta" },
  { id: 2, title: "Chicken Curry", time: 60, difficulty: "medium", description: "Spicy and flavorful Indian curry.", category: "curry" },
  { id: 3, title: "Beef Wellington", time: 120, difficulty: "hard", description: "Tender beef wrapped in pastry.", category: "meat" },
  { id: 4, title: "Greek Salad", time: 15, difficulty: "easy", description: "Fresh salad with feta and olives.", category: "salad" },
  { id: 5, title: "Ramen", time: 90, difficulty: "hard", description: "Japanese noodle soup with rich broth.", category: "soup" },
  { id: 6, title: "Pancakes", time: 20, difficulty: "easy", description: "Fluffy breakfast pancakes.", category: "breakfast" },
  { id: 7, title: "Butter Chicken", time: 70, difficulty: "medium", description: "Creamy tomato-based chicken curry.", category: "curry" },
  { id: 8, title: "Chocolate Soufflé", time: 80, difficulty: "hard", description: "Light and airy chocolate dessert.", category: "dessert" }
];


// ==========================
// STATE
// ==========================

let currentFilter = "all";
let currentSort = "none";


// ==========================
// DOM REFERENCES
// ==========================

const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");


// ==========================
// CREATE RECIPE CARD
// ==========================

const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>
      <p>${recipe.description}</p>
    </div>
  `;
};


// ==========================
// RENDER RECIPES
// ==========================

const renderRecipes = (recipesArray) => {
  if (recipesArray.length === 0) {
    recipeContainer.innerHTML = "<p>No recipes found 😢</p>";
    return;
  }

  const cardsHTML = recipesArray
    .map(recipe => createRecipeCard(recipe))
    .join("");

  recipeContainer.innerHTML = cardsHTML;
};


// ==========================
// FILTER FUNCTIONS (PURE)
// ==========================

const filterByDifficulty = (recipes, difficulty) => {
  return recipes.filter(recipe => recipe.difficulty === difficulty);
};

const filterByTime = (recipes, maxTime) => {
  return recipes.filter(recipe => recipe.time < maxTime);
};

const applyFilter = (recipes, filterType) => {
  switch (filterType) {
    case "easy":
    case "medium":
    case "hard":
      return filterByDifficulty(recipes, filterType);

    case "quick":
      return filterByTime(recipes, 30);

    case "all":
    default:
      return recipes;
  }
};


// ==========================
// SORT FUNCTIONS (PURE)
// ==========================

const sortByName = (recipes) => {
  return [...recipes].sort((a, b) =>
    a.title.localeCompare(b.title)
  );
};

const sortByTimeAsc = (recipes) => {
  return [...recipes].sort((a, b) =>
    a.time - b.time
  );
};

const applySort = (recipes, sortType) => {
  switch (sortType) {
    case "name":
      return sortByName(recipes);

    case "time":
      return sortByTimeAsc(recipes);

    case "none":
    default:
      return recipes;
  }
};


// ==========================
// UPDATE ACTIVE BUTTONS
// ==========================

const updateActiveButtons = () => {

  filterButtons.forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.filter === currentFilter) {
      btn.classList.add("active");
    }
  });

  sortButtons.forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.sort === currentSort) {
      btn.classList.add("active");
    }
  });

};


// ==========================
// MAIN DISPLAY FUNCTION
// ==========================

const updateDisplay = () => {

  let recipesToDisplay = recipes;

  recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);
  recipesToDisplay = applySort(recipesToDisplay, currentSort);

  renderRecipes(recipesToDisplay);
  updateActiveButtons();

  console.log(
    `Displaying ${recipesToDisplay.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
  );
};


// ==========================
// EVENT HANDLERS
// ==========================

const handleFilterClick = (event) => {
  currentFilter = event.target.dataset.filter;
  updateDisplay();
};

const handleSortClick = (event) => {
  currentSort = event.target.dataset.sort;
  updateDisplay();
};


// ==========================
// SETUP EVENT LISTENERS
// ==========================

const setupEventListeners = () => {

  filterButtons.forEach(button => {
    button.addEventListener("click", handleFilterClick);
  });

  sortButtons.forEach(button => {
    button.addEventListener("click", handleSortClick);
  });

};


// ==========================
// INITIALIZATION
// ==========================

setupEventListeners();
updateDisplay();