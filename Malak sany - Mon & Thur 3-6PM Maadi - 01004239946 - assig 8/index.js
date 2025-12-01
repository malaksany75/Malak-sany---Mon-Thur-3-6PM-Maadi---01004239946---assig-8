var recipes = [
    {
        name: "Honey Garlic Salmon",
        description: "Pan-seared salmon with a sweet and savory glaze",
        difficulty: "Easy",
        category: "Seafood",
        prepTime: "10 min",
        cookTime: "15 min",
        servings: "2 people",
        rating: 4.9,
        reviews: 187,
        image: "img/honey-salmon.jpeg",
        ingredients: [
            "2 salmon fillets (6oz each)",
            "3 tablespoons honey",
            "2 tablespoons soy sauce",
            "4 cloves garlic, minced",
            "1 tablespoon olive oil",
            "1 teaspoon fresh ginger, grated",
            "Sesame seeds for garnish",
            "Green onions, sliced"
        ],
        instructions: [
            "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
            "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
            "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
            "Warm taco shells according to package directions.",
            "Fill each shell with seasoned beef.",
            "Top with lettuce, tomatoes, cheese, and desired toppings."
        ],
        nutrition: {
            calories: "420 kcal",
            protein: "26g",
            carbs: "32g",
            fat: "20g",
            fiber: "4g",
            sodium: "780mg"
        },
        tips: [
            "Drain excess fat from beef for healthier tacos",
            "Warm shells in oven for better texture",
            "Prepare all toppings before cooking beef",
            "Use ground turkey for a lighter option"
        ]
    },
    {
        name: "Chicken Alfredo Pasta",
        description: "Creamy pasta with grilled chicken and parmesan",
        difficulty: "Easy",
        category: "Italian",
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "3 people",
        rating: 4.7,
        reviews: 312,
        image: "img/fettucini-pasta.jpeg",
        ingredients: [
            "300g fettuccine pasta",
            "2 chicken breasts",
            "2 cups heavy cream",
            "1 cup parmesan cheese",
            "3 cloves garlic, minced",
            "2 tablespoons butter",
            "Salt and pepper to taste",
            "Fresh parsley for garnish"
        ],
        instructions: [
            "Cook fettuccine according to package directions. Drain and set aside.",
            "Season chicken with salt and pepper. Grill until cooked through, about 6-7 minutes per side.",
            "In a large pan, melt butter over medium heat. Add minced garlic and cook for 1 minute.",
            "Pour in heavy cream and bring to a gentle simmer.",
            "Add parmesan cheese gradually, stirring until melted and smooth.",
            "Slice chicken and toss pasta with sauce. Top with chicken and parsley."
        ],
        nutrition: {
            calories: "680 kcal",
            protein: "42g",
            carbs: "58g",
            fat: "32g",
            fiber: "3g",
            sodium: "620mg"
        },
        tips: [
            "Don't overcook the pasta - al dente is best",
            "Use freshly grated parmesan for better flavor",
            "Add pasta water to thin sauce if needed",
            "Let chicken rest before slicing"
        ]
    },
    {
        name: "Beef Tacos",
        description: "Seasoned beef in crispy shells with fresh toppings",
        difficulty: "Easy",
        category: "Mexican",
        prepTime: "10 min",
        cookTime: "15 min",
        servings: "4 people",
        rating: 4.7,
        reviews: 289,
        image: "img/beef-tacos.jpeg",
        ingredients: [
            "500g ground beef",
            "2 tablespoons taco seasoning",
            "8 taco shells",
            "1 cup lettuce, shredded",
            "2 tomatoes, diced",
            "1 cup cheddar cheese, shredded",
            "Sour cream",
            "Salsa"
        ],
        instructions: [
            "Heat a large skillet over medium-high heat. Add ground beef and cook until browned, breaking it apart as it cooks.",
            "Drain excess fat from the pan.",
            "Add taco seasoning and 1/2 cup water. Stir well and simmer for 5-7 minutes until thickened.",
            "While beef simmers, warm taco shells in the oven at 350°F for 5 minutes.",
            "Fill each taco shell with seasoned beef.",
            "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately."
        ],
        nutrition: {
            calories: "420 kcal",
            protein: "26g",
            carbs: "32g",
            fat: "20g",
            fiber: "4g",
            sodium: "780mg"
        },
        tips: [
            "Drain excess fat from beef for healthier tacos.",
            "Warm shells in oven for better texture.",
            "Prepare all toppings before cooking beef.",
            "Use ground turkey for a lighter option."
        ]
    },
    {
        name: "Thai Green Curry",
        description: "Aromatic curry with vegetables and coconut milk",
        difficulty: "Medium",
        category: "Asian",
        prepTime: "15 min",
        cookTime: "25 min",
        servings: "4 people",
        rating: 4.6,
        reviews: 198,
        image: "img/thai-curry.jpeg",
        ingredients: [
            "2 tablespoons green curry paste",
            "400ml coconut milk",
            "300g chicken or tofu, cubed",
            "2 cups mixed vegetables",
            "Thai basil leaves",
            "1 tablespoon fish sauce",
            "1 teaspoon palm sugar",
            "2 tablespoons lime juice"
        ],
        instructions: [
            "Add 2 - 3 tablespoons of green curry paste and cook for 1 - 2 minutes until fragrant.",
            "Add 1 can (14 oz) of coconut milk and stir to combine with the paste. Bring to a simmer.",
            "Add 1 lb of chicken thighs (cut into bite-sized pieces)",
            "1 cup of sliced bell peppers, 1 cup of sliced zucchini",
            "1 cup of bamboo shoots. Simmer for 10-15 minutes until chicken is cooked through.",
            "Stir in 2 tablespoons of fish sauce, Cook for another 2-3 minutes.",
        ],
        nutrition: {
            calories: "450 kcal",
            protein: "28g",
            carbs: "15g",
            fat: "32g",
            fiber: "3g",
            sodium: "1200mg"
        },
        tips: [
            "Adjust curry paste amount based on desired spice level.",
            "Use full-fat coconut milk for creamier texture.",
            "Add lime juice at the end for extra tanginess.",
            "Serve with fresh cilantro and Thai chilies on the side."
        ]
    },
    {
        name: "Margherita Pizza",
        description: "Classic Italian pizza with fresh mozzarella and basil",
        difficulty: "Medium",
        category: "Italian",
        prepTime: "30 min",
        cookTime: "15 min",
        servings: "2 people",
        rating: 4.8,
        reviews: 445,
        image: "img/pizza.jpg",
        ingredients: [
            "Pizza dough (store-bought or homemade)",
            "1 cup tomato sauce",
            "200g fresh mozzarella cheese",
            "Fresh basil leaves",
            "2 tablespoons olive oil",
            "Salt to taste",
            "Oregano",
            "Garlic powder"
        ],
        instructions: [
            "Preheat oven to 475°F (245°C). Roll out pizza dough on a floured surface to about 12 inches in diameter.",
            "Transfer dough to a baking sheet or pizza stone. Brush with 1 tablespoon of olive oil.",
            "Spread 1/2 cup of tomato sauce evenly over the dough, leaving a small border.",
            "Top with 8 oz of fresh mozzarella slices, 1/4 cup of grated Parmesan, and a handful of fresh basil leaves.",
            "Drizzle with a bit more olive oil and season with salt and pepper.",
            "Bake for 12-15 minutes until crust is golden and cheese is bubbly."
        ],
        nutrition: {
            calories: "320 kcal",
            protein: "15g",
            carbs: "40g",
            fat: "12g",
            fiber: "2g",
            sodium: "650mg"
        },
        tips: [
            "Use high-quality fresh mozzarella for best melt.",
            "Preheat the pizza stone for a crispier crust.",
            "Add toppings sparingly to avoid sogginess.",
            "Let pizza rest for 2 minutes before slicing."
        ]
    },
    {
        name: "Teriyaki Chicken Bowl",
        description: "Glazed chicken with rice and steamed vegetables",
        difficulty: "Easy",
        category: "Asian",
        prepTime: "12 min",
        cookTime: "18 min",
        servings: "3 people",
        rating: 4.5,
        reviews: 234,
        image: "img/terryaki-chicken.jpeg",
        ingredients: [
            "3 chicken breasts, sliced",
            "1/2 cup teriyaki sauce",
            "2 cups cooked rice",
            "2 cups broccoli florets",
            "1 carrot, julienned",
            "Sesame seeds",
            "Green onions, sliced",
            "1 tablespoon vegetable oil"
        ],
        instructions: [
            "In a bowl, 1 minced garlic clove to make teriyaki sauce.",
            "Add 1 lb of chicken breast (cut into strips) and cook for 5-7 minutes until browned.",
            "Pour the teriyaki sauce over the chicken and simmer for 3-4 minutes.",
            "Cook 2 cups of rice according to package instructions.",
            "Serve chicken over rice, topped with steamed broccoli, carrots, and sesame seeds."
        ],
        nutrition: {
            calories: "480 kcal",
            protein: "35g",
            carbs: "55g",
            fat: "12g",
            fiber: "4g",
            sodium: "1100mg"
        },
        tips: [
            "Marinate chicken in sauce for 30 minutes for more flavor.",
            "Use low-sodium soy sauce to reduce saltiness.",
            "Add a cornstarch slurry to thicken sauce if needed.",
            "Garnish with green onions for freshness."
        ]
    },
    {
        name: "Mushroom Risotto",
        description: "Creamy Italian rice with mixed mushrooms",
        difficulty: "Hard",
        category: "Italian",
        prepTime: "15 min",
        cookTime: "35 min",
        servings: "4 people",
        rating: 4.9,
        reviews: 567,
        image: "img/Mushroom-Risotto.jpg",
        ingredients: [
            "2 cups arborio rice",
            "300g mixed mushrooms, sliced",
            "1 onion, finely chopped",
            "3 cloves garlic, minced",
            "1 cup white wine",
            "6 cups vegetable stock, warm",
            "1/2 cup parmesan cheese",
            "3 tablespoons butter"
        ],
        instructions: [
            "In a saucepan, heat 4 cups of vegetable broth over low heat to keep warm.",
            "Add 1 finely chopped onion and cook until softened, about 5 minutes.",
            "Add 1 cup of arborio rice and stir for 2 minutes until lightly toasted.",
            "Gradually add warm broth, 1/2 cup at a time, stirring constantly until absorbed.",
            "sauté 8 oz of sliced mushrooms in 1 tablespoon of butter until golden. Stir into risotto.",
            "Stir in 1/2 cup of grated Parmesan cheese and 2 tablespoons of chopped parsley."
        ],
        nutrition: {
            calories: "380 kcal",
            protein: "12g",
            carbs: "50g",
            fat: "14g",
            fiber: "3g",
            sodium: "900mg"
        },
        tips: [
            "Stir constantly to release starch for creaminess.",
            "Use a mix of mushroom varieties for depth of flavor.",
            "Add white wine instead of some broth for extra richness.",
            "Rest risotto for 5 minutes before serving."
        ]
    },
    {
        name: "BBQ Pulled Pork Sandwich",
        description: "Slow-cooked pork with tangy BBQ sauce",
        difficulty: "Medium",
        category: "American",
        prepTime: "20 min",
        cookTime: "4 hours",
        servings: "6 people",
        rating: 5.0,
        reviews: 678,
        image: "img/sandwich.jpg",
        ingredients: [
            "1.5kg pork shoulder",
            "2 cups BBQ sauce",
            "1 onion, sliced",
            "4 cloves garlic",
            "1 tablespoon paprika",
            "Brown sugar",
            "6 burger buns",
            "Coleslaw for serving"
        ],
        instructions: [
            "Rub 2 lbs of pork shoulder with 2 tablespoons of BBQ seasoning.",
            "Add 1 cup of BBQ sauce and 1/2 cup of apple cider vinegar.",
            "Cook on low for 8 hours until pork is tender.",
            "Shred the pork using two forks and mix with remaining sauce in the cooker.",
            "Toast 4 hamburger buns lightly.",
            "Pile pulled pork onto buns and top with coleslaw and pickles. Serve immediately."
        ],
        nutrition: {
            calories: "520 kcal",
            protein: "30g",
            carbs: "45g",
            fat: "24g",
            fiber: "2g",
            sodium: "1400mg"
        },
        tips: [
            "Cook pork low and slow for maximum tenderness.",
            "Make coleslaw ahead for better flavor melding.",
            "Use a mix of sweet and smoky BBQ sauces.",
            "Serve with extra napkins for messiness."
        ]
    },
    {
        name: "Greek Salad",
        description: "Fresh Mediterranean salad with feta and olives",
        difficulty: "Easy",
        category: "Mediterranean",
        prepTime: "15 min",
        cookTime: "0 min",
        servings: "4 people",
        rating: 4.6,
        reviews: 156,
        image: "img/saladd.jpg",
        ingredients: [
            "4 tomatoes, diced",
            "1 cucumber, sliced",
            "1 red onion, thinly sliced",
            "1 cup kalamata olives",
            "200g feta cheese, cubed",
            "3 tablespoons olive oil",
            "1 tablespoon red wine vinegar",
            "Oregano and salt to taste"
        ],
        instructions: [
            "In a large bowl, combine 2 chopped tomatoes, 1 cucumber (sliced), 1/2 red onion (thinly sliced)",
            "In a small bowl, whisk 3 tablespoons of olive oil, 1 tablespoon of red wine vinegar",
            "1 teaspoon of oregano, salt, and pepper.",
            "Pour dressing over the salad and toss gently.",
            "Let sit for 10 minutes to allow flavors to meld.",
            "Serve chilled or at room temperature."
        ],
        nutrition: {
            calories: "250 kcal",
            protein: "8g",
            carbs: "12g",
            fat: "20g",
            fiber: "3g",
            sodium: "800mg"
        },
        tips: [
            "Use ripe, in-season tomatoes for best flavor.",
            "Add grilled chicken or shrimp for a protein boost.",
            "Dress just before serving to keep crispness.",
            "Sprinkle with extra oregano before serving."
        ]
    },
    {
        name: "Beef Stir Fry",
        description: "Quick Asian-style beef with crisp vegetables",
        difficulty: "Easy",
        category: "Asian",
        prepTime: "15 min",
        cookTime: "10 min",
        servings: "3 people",
        rating: 4.7,
        reviews: 298,
        image: "img/beef-stir.jpeg",
        ingredients: [
            "400g beef sirloin, thinly sliced",
            "2 bell peppers, sliced",
            "1 broccoli head, florets",
            "3 tablespoons soy sauce",
            "2 tablespoons oyster sauce",
            "2 cloves garlic, minced",
            "1 teaspoon ginger, grated",
            "2 tablespoons vegetable oil"
        ],
        instructions: [
            "Slice 1 lb of flank steak into thin strips against the grain.",
            "In a bowl, mix 2 tablespoons soy sauce, 1 tablespoon oyster sauce, 1 teaspoon sesame oil.",
            "1 minced garlic clove for marinade. Marinate beef for 15 minutes.",
            "Heat 1 tablespoon of oil in a wok or large skillet over high heat.",
            "In the same pan, add 1 sliced bell pepper, 1 cup of broccoli florets, and 1 carrot (sliced).",
            "Return beef to pan, add marinade, and toss for 1 minute. Serve over steamed rice."
        ],
        nutrition: {
            "calories": "400 kcal",
            "protein": "32g",
            "carbs": "20g",
            "fat": "22g",
            "fiber": "4g",
            "sodium": "950mg"
        },
        tips: [
            "Cut beef thinly for quick cooking.",
            "Use high heat to achieve wok hei (smoky flavor).",
            "Add ginger for extra zing.",
            "Serve immediately to maintain crispness."]
    }
];

function showRecipe(recipe) {
    document.getElementById('recipeImage').src = recipe.image;
    document.getElementById('ratingNum').textContent = recipe.rating;
    document.getElementById('reviewCount').textContent = '(' + recipe.reviews + ' reviews)';
    document.getElementById('prepTime').textContent = recipe.prepTime;
    document.getElementById('cookTime').textContent = recipe.cookTime;
    document.getElementById('servings').textContent = recipe.servings;

    var diffBadge = document.getElementById('diffBadge');
    diffBadge.textContent = recipe.difficulty;
    diffBadge.className = 'badge-tag badge-' + recipe.difficulty.toLowerCase();

    document.getElementById('catBadge').textContent = recipe.category;
    document.getElementById('recipeName').textContent = recipe.name;
    document.getElementById('recipeDesc').textContent = recipe.description;

    // ingredients
    var box = document.getElementById('ingredientsBox');
    box.innerHTML = '';
    for (var i = 0; i < recipe.ingredients.length; i++) {
        var row = document.createElement('div');
        row.className = 'ingredient-row';
        var num = document.createElement('div');
        num.className = 'ingredient-num';
        num.textContent = i + 1;
        var txt = document.createElement('div');
        txt.className = 'ingredient-txt';
        txt.textContent = recipe.ingredients[i];
        row.appendChild(num);
        row.appendChild(txt);
        box.appendChild(row);
    }

//   instruction
    var insBox = document.getElementById('instructionsBox');
    insBox.innerHTML = "";
    recipe.instructions.forEach((step, i) => {
        insBox.innerHTML += `
            <div class="instruction-item">
                <div class="instruction-number">${i + 1}</div>
                <div class="instruction-text">${step}</div>
            </div>
        `;
    });

    // nutrition
    var nutGrid = document.getElementById('nutritionGrid');
    nutGrid.innerHTML = `
        <div class="nutrition-item">
            <div class="nutrition-icon calories"><i class="fa-solid fa-fire" style="color: #e05206;"></i></div>
            <div class="nutrition-info">
                <div class="nutrition-label">Calories</div>
                <div class="nutrition-value">${recipe.nutrition.calories}</div>
            </div>
        </div>
        <div class="nutrition-item">
            <div class="nutrition-icon protein"><i class="fa-solid fa-dumbbell" style="color: #499edf;"></i></div>
            <div class="nutrition-info">
                <div class="nutrition-label">Protein</div>
                <div class="nutrition-value">${recipe.nutrition.protein}</div>
            </div>
        </div>
        <div class="nutrition-item">
            <div class="nutrition-icon carbs"><i class="fa-brands fa-pagelines" style="color: #9d7d06;"></i></div>
            <div class="nutrition-info">
                <div class="nutrition-label">Carbohydrates</div>
                <div class="nutrition-value">${recipe.nutrition.carbs}</div>
            </div>
        </div>
        <div class="nutrition-item">
            <div class="nutrition-icon fat"><i class="fa-solid fa-droplet" style="color: #ea0606;"></i></div>
            <div class="nutrition-info">
                <div class="nutrition-label">Fat</div>
                <div class="nutrition-value">${recipe.nutrition.fat}</div>
            </div>
        </div>
        <div class="nutrition-item">
            <div class="nutrition-icon fiber"><i class="fa-solid fa-seedling" style="color: #12c415;"></i></div>
            <div class="nutrition-info">
                <div class="nutrition-label">Fiber</div>
                <div class="nutrition-value">${recipe.nutrition.fiber}</div>
            </div>
        </div>
        <div class="nutrition-item">
            <div class="nutrition-icon sodium"><i class="fa-solid fa-cube" style="color: #f91a68;"></i></div>
            <div class="nutrition-info">
                <div class="nutrition-label">Sodium</div>
                <div class="nutrition-value">${recipe.nutrition.sodium}</div>
            </div>
        </div>
    `;

    // chef tips
    var tipsBox = document.getElementById('tipsList');
    tipsBox.innerHTML = "";
    recipe.tips.forEach(tip => {
        tipsBox.innerHTML += `
            <div class="tip-item">
                <div class="tip-icon"></div>
                <div class="tip-text">${tip}</div>
            </div>
        `;
    });
}

function changeRecipe() {
    var randomIndex = Math.floor(Math.random() * recipes.length);
    showRecipe(recipes[randomIndex]);
}

window.onload = function () {
    changeRecipe();
};