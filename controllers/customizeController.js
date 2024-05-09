// Importer modellen
import { customizeModel } from '../models/customizeModel.js';

const customizeController = {
    // Metode for å håndtere valg av topping
    handleToppingSelection: function(event) {
        const selectedTopping = event.target.value;
        const paragraph = document.getElementById('topping');
        paragraph.textContent = `Toppings: ${selectedTopping}`;
    },

    // Metode for å håndtere endring av størrelsen på pizzaen
    handleSizeSelection: function(event) {
        const selectedSize = event.target.value; // Hent størrelsen fra verdien av den valgte radio-knappen
        console.log("sizee: " + selectedSize);
        
        // Oppdater størrelsen til den valgte pizzaen
        const selectedPizzaIndex = event.target.dataset.index;
        let cartItems = JSON.parse(localStorage.getItem('cartItems'));

        // Sjekk om selectedPizzaIndex er gyldig
        if (selectedPizzaIndex >= 0 && selectedPizzaIndex < cartItems.length) {
            cartItems[selectedPizzaIndex].size = selectedSize;
            
            // Lagre oppdaterte data til Local Storage
            localStorage.setItem('cartItems', JSON.stringify(cartItems));

            // Oppdater visningen med den nye størrelsen
            customizeController.updateViewFromLocalStorage(cartItems, selectedSize);
        } else {
            console.error('Invalid selectedPizzaIndex:', selectedPizzaIndex);
        }

        // Fjern tidligere valgt størrelse
        const previousSelectedSize = document.querySelector('.size-label.selected');
        if (previousSelectedSize) {
            previousSelectedSize.classList.remove('selected');
        }

        // Marker det valgte størrelsesalternativet med farge
        event.target.nextElementSibling.classList.add('selected');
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
    },

    // Metode for å sette en pizza i redigeringsmodus
    handleEditButtonClick: function(event) {
        const selectedPizzaDiv = event.target.closest('.selectedPizza');
        const allPizzaDivs = document.querySelectorAll('.selectedPizza');
        
        // Fjern redigeringsmodus fra alle pizza-diver
        allPizzaDivs.forEach(pizzaDiv => {
            pizzaDiv.classList.remove('editing-mode');
            pizzaDiv.style.border = 'none'; // Fjern rammen fra alle pizza-diver
        });

        // Legg til redigeringsmodus og visuell indikator på den valgte pizzaen
        selectedPizzaDiv.classList.add('editing-mode');
        selectedPizzaDiv.style.border = '2px solid blue'; // Endre fargen eller stilen etter behov
    },

    // Metode for å oppdatere visningen basert på data fra Local Storage
    updateViewFromLocalStorage: function(cartItems, selectedSize) {
        // Sjekk om cartItems er et objekt, og konverter det til en array hvis det er tilfelle
        if (typeof cartItems === 'object' && cartItems !== null && !Array.isArray(cartItems)) {
            cartItems = [cartItems]; // Konverter objektet til en array med ett element
        }

        // Sjekk om cartItems er en array før du bruker forEach
        if (Array.isArray(cartItems)) {
            // Finn det elementet der du vil vise pizzaen
            const selectedPizzaDiv = document.querySelector('.selectedPizza');

            // Tøm innholdet i valgt pizza-diven før du legger til nytt innhold
            selectedPizzaDiv.innerHTML = '';

            // Loop gjennom hver pizza i handlekurven
            cartItems.forEach(item => {
                // Opprett en ny div for hver pizza
                const pizzaDiv = document.createElement('div');

                // Sett opp innholdet for pizzaen med navn og antall
                pizzaDiv.innerHTML = `
                    <p>${item.quantity}x ${item.name}</p>
                    <p>Size: ${selectedSize}</p> <!-- Vis valgt størrelse -->
                    <button class="edit-button">Edit</button>
                `;

                // Legg til pizza-diven i valgt pizza-diven
                selectedPizzaDiv.appendChild(pizzaDiv);
            });
        } else {
            console.error('cartItems is not an array:', cartItems);
        }
    }
};

export { customizeController };
