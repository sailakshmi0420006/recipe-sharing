alert("JavaScript connected");

const form = document.getElementById("recipeForm");
const recipeList = document.getElementById("recipeList");

let recipes = JSON.parse(localStorage.getItem("recipes")) || [];

function displayRecipes() {
    recipeList.innerHTML = "";

    recipes.forEach(recipe => {
        const div = document.createElement("div");
        div.className = "recipe-card";
        div.innerHTML = `
            <h3>${recipe.name}</h3>
            <img src="${recipe.image}" style="width:100%;border-radius:8px;">
            <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
            <p><strong>Steps:</strong> ${recipe.steps}</p>
        `;
        recipeList.appendChild(div);
    });
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("recipeName").value;
    const ingredients = document.getElementById("ingredients").value;
    const steps = document.getElementById("steps").value;
    const imageFile = document.getElementById("image").files[0];

    if (!imageFile) {
        alert("Please select an image");
        return;
    }

    const reader = new FileReader();
    reader.onload = function() {
        recipes.push({
            name,
            ingredients,
            steps,
            image: reader.result
        });

        localStorage.setItem("recipes", JSON.stringify(recipes));
        displayRecipes();
        form.reset();
    };

    reader.readAsDataURL(imageFile);
});

displayRecipes();