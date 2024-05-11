// Importer modellen
import { customizeModel } from '../models/customizeModel.js';

let selectedPizzaIndex = null; // Lagre indeksen til den valgte pizzaen for redigering

const customizeController = {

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
        if (typeof cartItems === 'object' && cartItems !== null && !Array.isArray(cartItems)) {
            cartItems = [cartItems];
        }

        if (Array.isArray(cartItems)) {
            customizeController.generatePizzaIds(cartItems);

            const selectedPizzaDiv = document.querySelector('.selectedPizza');

            selectedPizzaDiv.innerHTML = '';

            cartItems.forEach((item, index) => {
                const pizzaId = item.id;

                const pizzaDiv = document.createElement('div');

                const pizzaContent = document.createElement('p');
                pizzaContent.textContent = `${item.quantity}x ${item.name}`;
                pizzaDiv.appendChild(pizzaContent);

                const sizeParagraph = document.createElement('p');
                sizeParagraph.className = 'pizza-size';
                sizeParagraph.textContent = `Size: ${item.size}`;
                pizzaDiv.appendChild(sizeParagraph);

                const extraToppingsParagraph = document.createElement('p');
                extraToppingsParagraph.id = `extra-toppings-${pizzaId}`;
                extraToppingsParagraph.textContent = "Extra Toppings: ";
                pizzaDiv.appendChild(extraToppingsParagraph);

                const editRadio = document.createElement('input');
                editRadio.type = 'radio';
                editRadio.name = 'edit-pizza';
                editRadio.value = pizzaId;
                pizzaDiv.appendChild(editRadio);

                const editLabel = document.createElement('label');
                editLabel.textContent = "Edit";
                pizzaDiv.appendChild(editLabel);

                selectedPizzaDiv.appendChild(pizzaDiv);

                if (index < cartItems.length - 1) {
                    const hr = document.createElement('hr');
                    selectedPizzaDiv.appendChild(hr);
                }
            });

            const selectedPizzaRadio = document.querySelector('input[name="edit-pizza"]:checked');
            if (selectedPizzaRadio) {
                const selectedPizzaContainer = selectedPizzaRadio.parentElement;
                const extraToppingsParagraph = document.createElement('p');
                extraToppingsParagraph.id = `extra-toppings-${selectedPizzaRadio.value}`;
                extraToppingsParagraph.textContent = "Extra Toppings: ";
                const editRadio = selectedPizzaContainer.querySelector('input[name="edit-pizza"]');
                selectedPizzaContainer.insertBefore(extraToppingsParagraph, editRadio.nextSibling);
            } else {
                console.error('No pizza selected for adding toppings');
            }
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
        customizeController.updateViewFromLocalStorage(cartItems);
    } else {
        console.error('No pizza selected for size change');
    }
},

handleAddButtonClick: function(event) {
    const selectedPizzaRadio = document.querySelector('input[name="edit-pizza"]:checked');
    if (selectedPizzaRadio) {
        const toppingsDropdown = document.querySelector('.toppings-dropdown');
        const selectedTopping = toppingsDropdown.value;
        const selectedPizzaId = selectedPizzaRadio.value;
        const extraToppingsParagraph = document.getElementById(`extra-toppings-${selectedPizzaId}`);

        if (extraToppingsParagraph) {
            // Sjekk om toppingen allerede eksisterer i arrayen
            let existingToppings = extraToppingsParagraph.dataset.toppings ? extraToppingsParagraph.dataset.toppings.split(',') : [];
            if (!existingToppings.includes(selectedTopping)) {
                existingToppings.push(selectedTopping);
                extraToppingsParagraph.textContent = "Extra Toppings: " + existingToppings.join(', ');
                extraToppingsParagraph.dataset.toppings = existingToppings.join(',');

                // Vis en melding om at toppingen er lagt til
                const message = `${selectedTopping} has been added to your pizza toppings.`;
                alert(message); // Vis en enkel varsling, du kan tilpasse dette til ditt brukergrensesnitt
            } else {
                // Melding hvis toppingen allerede er lagt til
                const message = `${selectedTopping} is already added to your pizza toppings.`;
                alert(message); // Vis en enkel varsling, du kan tilpasse dette til ditt brukergrensesnitt
            }

            // Oppdater Local Storage med de oppdaterte ekstra toppings
            let cartItems = JSON.parse(localStorage.getItem('cartItems'));
            const selectedPizzaIndex = cartItems.findIndex(item => item.id === selectedPizzaId);
            if (selectedPizzaIndex !== -1) {
                cartItems[selectedPizzaIndex].toppings = existingToppings;
                localStorage.setItem('cartItems', JSON.stringify(cartItems));
            }
        } else {
            console.error('No extra toppings paragraph found');
        }
    } else {
        console.error('No pizza selected for adding toppings');
    }
}






};

export { customizeController };
