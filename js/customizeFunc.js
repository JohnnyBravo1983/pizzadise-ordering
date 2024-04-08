const selectElement = document.querySelector('.toppings-dropdown');

selectElement.addEventListener('change', (event) => {
    const paragraph = document.getElementById('pizzaName');
    paragraph.textContent = `Toppings: ${event.target.value}`;
});

const sizeInputs = document.querySelectorAll('input[name="size"]');

sizeInputs.forEach((input) => {
    input.addEventListener('change', (event) => {
        const selectedPizzaDiv = document.querySelector('.selectedPizza');
        const paragraph = document.getElementById('pizzaSize');
        paragraph.textContent = `Pizza size: ${event.target.value}`;
        selectedPizzaDiv.appendChild(paragraph);
    });
});

const styleInputs = document.querySelectorAll('input[name="pizza-style"]');

styleInputs.forEach((input) => {
    input.addEventListener('change', (event) => {
        const selectedPizzaDiv = document.querySelector('.selectedPizza');
        const paragraph = document.getElementById('pizzaStyle');
        paragraph.textContent = `Pizza style: ${event.target.value}`;
        selectedPizzaDiv.appendChild(paragraph);
    });
});
