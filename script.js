const button = document.querySelector("#allergens-button");
const allergens = document.querySelector("#allergens");

button.addEventListener("click", () => {
  allergens.classList.toggle("hidden");
});