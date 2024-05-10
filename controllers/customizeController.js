// Importer modellen
import { customizeModel } from '../models/customizeModel.js';

let selectedPizzaIndex = null; // Lagre indeksen til den valgte pizzaen for redigering

const customizeController = {
    // Metode for å håndtere valg av topping
    handleToppingSelection: function(event) {
        const selectedTopping = event.target.value;
        const paragraph = document.getElementById('topping');
        paragraph.textContent = `Toppings: ${selectedTopping}`;
    },

    // Metode for å lagre den valgte pizzaens indeks for redigering
    setSelectedPizzaIndex: function(index) {
        selectedPizzaIndex = index;
    },

    // Metode for å generere unike ID-er til pizzaene
    generatePizzaIds: function(cartItems) {
        cartItems.forEach((item, index) => {
            item.id = `pizza-${index + 1}`;
            item.index = index; // Legg til en egenskap for indeksen til pizzaen
        });
    },

   // Metode for å oppdatere visningen basert på data fra Local Storage
updateViewFromLocalStorage: function(cartItems) {
    // Sjekk om cartItems er et objekt, og konverter det til en array hvis det er tilfelle
    if (typeof cartItems === 'object' && cartItems !== null && !Array.isArray(cartItems)) {
        cartItems = [cartItems]; // Konverter objektet til en array med ett element
    }

    // Sjekk om cartItems er en array før du bruker forEach
    if (Array.isArray(cartItems)) {
        // Generer unike ID-er til pizzaene
        customizeController.generatePizzaIds(cartItems);

        // Finn det elementet der du vil vise pizzaen
        const selectedPizzaDiv = document.querySelector('.selectedPizza');

        // Tøm innholdet i valgt pizza-diven før du legger til nytt innhold
        selectedPizzaDiv.innerHTML = '';

        // Loop gjennom hver pizza i handlekurven
        cartItems.forEach((item, index) => {
            // Lag en unik ID for den nye pizzaen
            const pizzaId = item.id;

            // Opprett en ny div for hver pizza
            const pizzaDiv = document.createElement('div');

            // Sett opp innholdet for pizzaen med navn, antall og den unike ID-en
            pizzaDiv.innerHTML = `
                <p>${item.quantity}x ${item.name}</p>
                <p>Size: ${item.size}</p> <!-- Vis størrelsen til den aktuelle pizzaen -->
                <label><input type="radio" name="edit-pizza" value="${pizzaId}"> Edit</label>
            `;

            // Legg til pizza-diven i valgt pizza-diven
            selectedPizzaDiv.appendChild(pizzaDiv);

            // Legg til en horisontal strek mellom hvert element, unntatt det siste
            if (index < cartItems.length - 1) {
                const hr = document.createElement('hr');
                selectedPizzaDiv.appendChild(hr);
            }
        });

    } else {
        console.error('cartItems is not an array:', cartItems);
    }
},


// Metode for å håndtere endring av størrelsen på pizzaen
handleSizeSelection: function(event) {
    const selectedSize = event.target.value; // Hent størrelsen fra verdien av den valgte radio-knappen
    const selectedPizzaIndex = Array.from(document.querySelectorAll('input[name="edit-pizza"]')).findIndex(input => input.checked); // Finn indeksen til den valgte radio-knappen
    console.log('selectedind: ' + selectedPizzaIndex);

    // Hent pizzaene fra Local Storage
    let cartItems = JSON.parse(localStorage.getItem('cartItems'));

    if (selectedPizzaIndex !== -1) {
        // Oppdater størrelsen til den valgte pizzaen
        cartItems[selectedPizzaIndex].size = selectedSize;

        // Lagre oppdaterte data til Local Storage
        localStorage.setItem('cartItems', JSON.stringify(cartItems));

        // Oppdater visningen med den nye størrelsen
        customizeController.updateViewFromLocalStorage(cartItems, selectedSize);
    } else {
        console.error('No pizza selected for size change');
    }
},


    
    // Metode for å legge til ny topping
    handleAddButtonClick: function() {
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
    }

    

};

export { customizeController };
