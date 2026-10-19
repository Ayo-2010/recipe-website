const recipes = [
  {
    id: 1,
    title: 'Fluffy Buttermilk Pancakes',
    category: 'breakfast',
    emoji: '🥞',
    time: '20 min',
    difficulty: 'Easy',
    description: 'Golden, tall pancakes with a tender crumb — the weekend classic.',
    ingredients: [
      '1 ½ cups all-purpose flour',
      '3 ½ tsp baking powder',
      '1 tbsp sugar',
      '1 ¼ cups buttermilk',
      '1 large egg',
      '3 tbsp melted butter'
    ],
    steps: [
      'Whisk flour, baking powder, sugar and a pinch of salt in a bowl.',
      'In another bowl beat buttermilk, egg and melted butter.',
      'Fold wet into dry until just combined — lumps are fine.',
      'Cook ¼-cup portions on a buttered pan until bubbles form, then flip.'
    ]
  },
  {
    id: 2,
    title: 'Creamy Tomato Pasta',
    category: 'dinner',
    emoji: '🍝',
    time: '25 min',
    difficulty: 'Easy',
    description: 'Rich tomato sauce, a swirl of cream and perfectly al dente pasta.',
    ingredients: [
      '300 g spaghetti',
      '2 cloves garlic, minced',
      '1 can (400 g) crushed tomatoes',
      '½ cup heavy cream',
      '1 tsp dried oregano',
      'Fresh basil & parmesan'
    ],
    steps: [
      'Cook pasta in well-salted water until al dente. Reserve a cup of water.',
      'Sauté garlic in olive oil for 1 minute.',
      'Add tomatoes and oregano; simmer 10 minutes.',
      'Stir in cream and pasta, loosening with pasta water. Top with basil.'
    ]
  },
  {
    id: 3,
    title: 'Rainbow Grain Bowl',
    category: 'lunch',
    emoji: '🥗',
    time: '15 min',
    difficulty: 'Easy',
    description: 'A crunchy, colorful bowl with a bright lemon-tahini dressing.',
    ingredients: [
      '1 cup cooked quinoa',
      '1 cup chickpeas, roasted',
      '1 avocado, sliced',
      '1 cup shredded red cabbage',
      '2 tbsp tahini + 1 lemon',
      'Salt & pepper'
    ],
    steps: [
      'Whisk tahini, lemon juice and water into a pourable dressing.',
      'Layer quinoa, chickpeas, cabbage and avocado in a bowl.',
      'Drizzle generously with dressing.',
      'Finish with salt, pepper and toasted seeds.'
    ]
  },
  {
    id: 4,
    title: 'Molten Chocolate Cake',
    category: 'dessert',
    emoji: '🍫',
    time: '30 min',
    difficulty: 'Medium',
    description: 'Crisp edges, a liquid chocolate center. Best served warm.',
    ingredients: [
      '115 g dark chocolate',
      '115 g butter',
      '2 eggs + 2 yolks',
      '½ cup sugar',
      '¼ cup flour',
      'Pinch of salt'
    ],
    steps: [
      'Melt chocolate and butter together; cool slightly.',
      'Whisk eggs, yolks and sugar until pale.',
      'Fold in chocolate, then flour and salt.',
      'Bake at 220°C for 11–12 minutes. Serve immediately.'
    ]
  },
  {
    id: 5,
    title: 'Sunrise Avocado Toast',
    category: 'breakfast',
    emoji: '🥑',
    time: '10 min',
    difficulty: 'Easy',
    description: 'Sourdough, smashed avocado, chili flakes and a soft egg.',
    ingredients: [
      '2 slices sourdough',
      '1 ripe avocado',
      '2 eggs',
      'Chili flakes',
      'Lemon juice',
      'Flaky salt'
    ],
    steps: [
      'Toast the sourdough until deeply golden.',
      'Smash avocado with lemon juice, salt and pepper.',
      'Poach or fry the eggs to your liking.',
      'Pile avocado on toast, top with eggs and chili flakes.'
    ]
  },
  {
    id: 6,
    title: 'One-Pan Lemon Chicken',
    category: 'dinner',
    emoji: '🍗',
    time: '40 min',
    difficulty: 'Medium',
    description: 'Juicy chicken thighs roasted with lemons, potatoes and herbs.',
    ingredients: [
      '4 chicken thighs',
      '500 g baby potatoes',
      '2 lemons, halved',
      '4 cloves garlic',
      'Fresh thyme',
      'Olive oil'
    ],
    steps: [
      'Toss potatoes, garlic and lemon with oil and salt in a roasting pan.',
      'Season chicken and nestle on top, skin-side up.',
      'Roast at 200°C for 35 minutes until golden.',
      'Squeeze the roasted lemon over everything before serving.'
    ]
  },
  {
    id: 7,
    title: 'Berry Yogurt Parfait',
    category: 'dessert',
    emoji: '🍓',
    time: '5 min',
    difficulty: 'Easy',
    description: 'Layers of creamy yogurt, crunchy granola and fresh berries.',
    ingredients: [
      '2 cups Greek yogurt',
      '1 cup mixed berries',
      '1 cup granola',
      '2 tbsp honey',
      'Vanilla extract'
    ],
    steps: [
      'Stir vanilla into the yogurt.',
      'Layer yogurt, granola and berries in a glass.',
      'Repeat the layers once more.',
      'Drizzle with honey and serve chilled.'
    ]
  },
  {
    id: 8,
    title: 'Smoky Black Bean Tacos',
    category: 'lunch',
    emoji: '🌮',
    time: '20 min',
    difficulty: 'Easy',
    description: 'Spiced black beans, quick pickled onion and creamy avocado.',
    ingredients: [
      '8 small corn tortillas',
      '1 can black beans',
      '1 tsp smoked paprika',
      '1 red onion',
      '1 avocado',
      'Lime & cilantro'
    ],
    steps: [
      'Quick-pickle the sliced onion in lime juice and salt.',
      'Warm beans with paprika and a splash of water.',
      'Char the tortillas in a dry pan.',
      'Fill with beans, avocado, pickled onion and cilantro.'
    ]
  }
];

const grid = document.getElementById('recipeGrid');
const chips = document.querySelectorAll('.chip');
const emptyState = document.getElementById('emptyState');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');
const themeToggle = document.getElementById('themeToggle');
const yearEl = document.getElementById('year');

let activeCategory = 'all';

function renderCards() {
  const visible = recipes.filter(
    (r) => activeCategory === 'all' || r.category === activeCategory
  );

  grid.innerHTML = '';
  emptyState.hidden = visible.length !== 0;

  visible.forEach((recipe, index) => {
    const card = document.createElement('article');
    card.className = 'recipe-card';
    card.style.animationDelay = `${index * 60}ms`;
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.innerHTML = `
      <div class="recipe-thumb">${recipe.emoji}</div>
      <div class="recipe-body">
        <h3>${recipe.title}</h3>
        <p class="recipe-desc">${recipe.description}</p>
        <div class="recipe-meta">
          <span class="tag">${recipe.category}</span>
          <span>⏱ ${recipe.time} · ${recipe.difficulty}</span>
        </div>
      </div>
    `;

    card.addEventListener('click', () => openModal(recipe));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(recipe);
      }
    });

    grid.appendChild(card);
  });
}

function openModal(recipe) {
  document.getElementById('modalEmoji').textContent = recipe.emoji;
  document.getElementById('modalTitle').textContent = recipe.title;
  document.getElementById('modalMeta').textContent =
    `${recipe.category.toUpperCase()} · ${recipe.time} · ${recipe.difficulty}`;
  document.getElementById('modalDesc').textContent = recipe.description;

  const ing = document.getElementById('modalIngredients');
  const steps = document.getElementById('modalSteps');
  ing.innerHTML = '';
  steps.innerHTML = '';

  recipe.ingredients.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    ing.appendChild(li);
  });

  recipe.steps.forEach((step) => {
    const li = document.createElement('li');
    li.textContent = step;
    steps.appendChild(li);
  });

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    activeCategory = chip.dataset.category;
    renderCards();
  });
});

modalClose.addEventListener('click', closeModal);
modal.querySelector('[data-close]').addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeToggle.textContent = dark ? '☀️' : '🌙';
  localStorage.setItem('tastyTableTheme', dark ? 'dark' : 'light');
}

themeToggle.addEventListener('click', () => {
  setTheme(!document.body.classList.contains('dark'));
});

yearEl.textContent = new Date().getFullYear();
setTheme(localStorage.getItem('tastyTableTheme') === 'dark');
renderCards();
