const selectElement = document.querySelector('.toppings-dropdown');

selectElement.addEventListener('change', (event) => {
    const paragraph = document.getElementById('topping');
    paragraph.textContent = `Toppings: ${event.target.value}`;
});

const sizeInputs = document.querySelectorAll('input[name="size"]');
sizeInputs.forEach((input) => {
    input.addEventListener('change', (event) => {
        const paragraph = document.getElementById('pizzaSize');
        paragraph.textContent = `Pizza size: ${event.target.value}`;
    });
});

const styleInputs = document.querySelectorAll('input[name="pizza-style"]');
styleInputs.forEach((input) => {
    input.addEventListener('change', (event) => {
        const paragraph = document.getElementById('pizzaStyle');
        paragraph.textContent = `Pizza style: ${event.target.value}`;
    });
});


document.querySelector('.add-button').addEventListener('click', function() {
    const toppingsContainer = document.getElementById('Toppings');
    const newDropdown = document.createElement('select');
    newDropdown.className = 'toppings-dropdown';
    newDropdown.innerHTML = `
        <option value="pepperoni">Pepperoni</option>
        <option value="ham">Ham</option>
        <option value="mushrooms">Mushrooms</option>
        <option value="beef">Beef</option>
        <option value="bacon">Bacon</option>
        // Legg til flere toppings her
    `;
    const uniqueID = `dropdown-${document.querySelectorAll('.toppings-dropdown').length + 1}`;
    newDropdown.id = uniqueID;

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.className = 'delete-button';

    const dropdownWrapper = document.createElement('div');
    dropdownWrapper.className = 'dropdown-wrapper';
    dropdownWrapper.style.display = 'flex'; // Gjør dette for å bruke flexbox
    dropdownWrapper.style.alignItems = 'center'; // Sentrerer elementene vertikalt
    dropdownWrapper.style.justifyContent = 'space-between'; // Fordeler plass mellom dropdown og knappen
    dropdownWrapper.appendChild(newDropdown);
    dropdownWrapper.appendChild(deleteButton);

    toppingsContainer.appendChild(dropdownWrapper);

    const newParagraph = document.createElement('p');
    newParagraph.id = `topping-${uniqueID}`;
    newParagraph.textContent = "Toppings: ";
    document.querySelector('.selectedPizza').appendChild(newParagraph);

    newDropdown.addEventListener('change', function(event) {
        const selectedValue = event.target.value;
        document.getElementById(`topping-${uniqueID}`).textContent = `Toppings: ${selectedValue}`;
    });

    deleteButton.addEventListener('click', function() {
        dropdownWrapper.remove();
        document.getElementById(`topping-${uniqueID}`).remove();
    });
});


document.querySelector('.addPizza-button').addEventListener('click', function() {
    const selectedPizzaContainer = document.getElementById('right-box');

    // Finn den eksisterende selectedPizza-diven
    const existingSelectedPizza = document.querySelector('.selectedPizza');

    // Lag en klon av den eksisterende selectedPizza-diven
    const newSelectedPizza = existingSelectedPizza.cloneNode(true);

    // Fjern den eksisterende "Pizza 1" paragrafen fra klonen hvis den eksisterer
    const existingPizzaNumber = newSelectedPizza.querySelector('p');
    if (existingPizzaNumber) {
        existingPizzaNumber.remove();
    }

    // Finn ut antallet pizzaer ved å telle antallet div-er med klassenavn "selectedPizza"
    const pizzaCount = document.querySelectorAll('.selectedPizza').length;

    // Legg til en paragraf i den klonede div'en som viser nummeret på pizzaen
    const pizzaNumberParagraph = document.createElement('p');
    pizzaNumberParagraph.textContent = `Pizza ${pizzaCount + 1}`;
    newSelectedPizza.insertBefore(pizzaNumberParagraph, newSelectedPizza.firstChild);

    // Legg til en "Delete" -knapp inne i den klonede div'en
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', function() {
        this.closest('.selectedPizza').remove(); // Slett den nærmeste overordnede .selectedPizza-diven når knappen blir klikket
    });
    newSelectedPizza.appendChild(deleteButton);

    // Legg til den klonede div'en før "Add pizza" -knappen
    selectedPizzaContainer.insertBefore(newSelectedPizza, this);
});


// Legg til en eventlytter til dokumentet som lytter etter klikk på hele siden
document.addEventListener('click', function(event) {
    // Sjekk om det klikkede elementet har klassen "edit-button"
    if (event.target.classList.contains('edit-button')) {
        // Finn den nærmeste overordnede .selectedPizza-diven
        const selectedPizzaDiv = event.target.closest('.selectedPizza');

        // Sett denne pizzaen i redigeringsmodus
        setEditMode(selectedPizzaDiv);
    }
});

// Funksjon for å sette en pizza i redigeringsmodus
function setEditMode(selectedPizzaDiv) {
    // Finn paragrafene som inneholder informasjonen om pizzaen
    const pizzaSizeParagraph = selectedPizzaDiv.querySelector('.pizza-size');
    const pizzaStyleParagraph = selectedPizzaDiv.querySelector('.pizza-style');
    const toppingsParagraph = selectedPizzaDiv.querySelector('.toppings');

    // Lag input-felter for å redigere informasjonen
    const sizeInput = document.createElement('input');
    sizeInput.type = 'text';
    sizeInput.value = pizzaSizeParagraph.textContent;
    pizzaSizeParagraph.innerHTML = '';
    pizzaSizeParagraph.appendChild(sizeInput);

    const styleInput = document.createElement('input');
    styleInput.type = 'text';
    styleInput.value = pizzaStyleParagraph.textContent;
    pizzaStyleParagraph.innerHTML = '';
    pizzaStyleParagraph.appendChild(styleInput);

    const toppingsInput = document.createElement('input');
    toppingsInput.type = 'text';
    toppingsInput.value = toppingsParagraph.textContent;
    toppingsParagraph.innerHTML = '';
    toppingsParagraph.appendChild(toppingsInput);
}







