// Importer modellen
import { customizeModel } from '../models/customizeModel.js';





let selectedPizzaIndex = null; // Lagre indeksen til den valgte pizzaen for redigering

const customizeController = {


/*
// Metode for å hente lagrede data fra Local Storage og oppdatere visningen
updateFromLocalStorage: function() {
    let cartItems = customizeModel.pizzas;
    console.log('Type of cartItems:', typeof cartItems);
    console.log('Content of cartItems:', cartItems);
    // Sjekk om det er lagrede data i Local Storage
  
    // Oppdater visningen med lagrede data
    customizeController.updateViewFromLocalStorage(cartItems);
       
    
},


*/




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
updateViewFromLocalStorage: function() {
    // Hent pizzaene fra Local Storage
    let cartItems = customizeModel.pizzas;
    console.log('itemsa:', JSON.stringify(cartItems, null, 2));

    // Sjekk om cartItems er et objekt og ikke en matrise og konverter det til en matrise hvis nødvendig
    if (typeof cartItems === 'object' && cartItems !== null && !Array.isArray(cartItems)) {
        cartItems = [cartItems];
    }

    // Sjekk om cartItems er en matrise
    if (Array.isArray(cartItems)) {
        // Generer unike ID-er til pizzaene
        customizeController.generatePizzaIds(cartItems);

        // Finn den valgtePizza-diven i HTML-en
        const selectedPizzaDiv = document.querySelector('.selectedPizza');

        // Tøm innholdet i selectedPizzaDiv for å klargjøre for ny visning
        selectedPizzaDiv.innerHTML = '';

        // Gå gjennom hver pizza i cartItems
        cartItems.forEach((item, index) => {
            // Hent pizzaens ID
            const pizzaId = item.id;

            // Opprett et nytt div-element for pizzaen
            const pizzaDiv = document.createElement('div');

            // Opprett et paragraph-element for pizzaens navn og sett innholdet til pizzaens navn
            const pizzaContent = document.createElement('p');
            pizzaContent.textContent = `${item.name}`;
            pizzaDiv.appendChild(pizzaContent);

            // Opprett et paragraph-element for pizzaens størrelse og sett innholdet til størrelsen
            const sizeParagraph = document.createElement('p');
            sizeParagraph.className = 'pizza-size';
            sizeParagraph.textContent = `Size: ${item.size}`;
            pizzaDiv.appendChild(sizeParagraph);

            // Opprett et paragraph-element for ekstra pålegg og sett innholdet til "Extra Toppings: "
            const extraToppingsParagraph = document.createElement('p');
            extraToppingsParagraph.id = `extra-toppings-${pizzaId}`;
            extraToppingsParagraph.textContent = "Extra Toppings: ";
            pizzaDiv.appendChild(extraToppingsParagraph);

            // Opprett en radioknapp for å redigere pizzaen og sett attributtene
            const editRadio = document.createElement('input');
            editRadio.type = 'radio';
            editRadio.name = 'edit-pizza';
            editRadio.value = pizzaId;
            pizzaDiv.appendChild(editRadio);

            // Opprett en etikett for redigering og sett innholdet til "Edit"
            const editLabel = document.createElement('label');
            editLabel.textContent = "Edit";
            pizzaDiv.appendChild(editLabel);

            // Legg til pizzaDiv til selectedPizzaDiv
            selectedPizzaDiv.appendChild(pizzaDiv);

            // Legg til en horisontal linje mellom pizzaene, unntatt den siste
            if (index < cartItems.length - 1) {
                const hr = document.createElement('hr');
                selectedPizzaDiv.appendChild(hr);
            }    
        });

        // Sjekk om en pizza er valgt for å legge til ekstra pålegg
        const selectedPizzaRadio = document.querySelector('input[name="edit-pizza"]:checked');
        if (selectedPizzaRadio) {
            // Finn beholderen for den valgte pizzaen
            const selectedPizzaContainer = selectedPizzaRadio.parentElement;
            // Opprett et paragraph-element for ekstra pålegg
            const extraToppingsParagraph = document.createElement('p');
            extraToppingsParagraph.id = `extra-toppings-${selectedPizzaRadio.value}`;
            extraToppingsParagraph.textContent = "Extra Toppings: ";
            // Finn radioknappen for redigering og sett inn paragraph-elementet etter den
            const editRadio = selectedPizzaContainer.querySelector('input[name="edit-pizza"]');
            selectedPizzaContainer.insertBefore(extraToppingsParagraph, editRadio.nextSibling);
        } else {
            console.error('No pizza selected for adding toppings');
        }
    } else {
        // Gi en feilmelding hvis cartItems ikke er en matrise
        console.error('cartItems is not an array:', cartItems);
    }

},    

  // Metode for å håndtere endring av størrelsen på pizzaen
handleSizeSelection: function(event) {
    const selectedSize = event.target.value; // Hent størrelsen fra verdien av den valgte radio-knappen
    const selectedPizzaIndex = Array.from(document.querySelectorAll('input[name="edit-pizza"]')).findIndex(input => input.checked); // Finn indeksen til den valgte radio-knappen
    console.log('selectedind: ' + selectedPizzaIndex);

    // Hent pizzaene fra Local Storage
let cartItems = customizeModel.pizzas;
console.log('Pizzaer i controller:' + cartItems);

    if (selectedPizzaIndex !== -1) {
        // Oppdater størrelsen til den valgte pizzaen
        cartItems[selectedPizzaIndex].size = selectedSize;

        // Lagre oppdaterte data til Local Storage
        customizeModel.savePizzas();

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
            let existingToppings = extraToppingsParagraph.dataset.extraToppings ? extraToppingsParagraph.dataset.extraToppings.split(',') : [];
            if (!existingToppings.includes(selectedTopping)) {
                existingToppings.push(selectedTopping);
                extraToppingsParagraph.textContent = "Extra Toppings: " + existingToppings.join(', ');
                extraToppingsParagraph.dataset.extraToppings = existingToppings.join(',');

                // Vis en melding om at toppingen er lagt til
                const message = `${selectedTopping} has been added to your pizza toppings.`;
                alert(message); // Vis en enkel varsling, du kan tilpasse dette til ditt brukergrensesnitt
            } else {
                // Melding hvis toppingen allerede er lagt til
                const message = `${selectedTopping} is already added to your pizza toppings.`;
                alert(message); // Vis en enkel varsling, du kan tilpasse dette til ditt brukergrensesnitt
            }

            // Oppdater Local Storage med de oppdaterte ekstra toppings
            let cartItems = customizeModel.pizzas;
            const selectedPizzaIndex = cartItems.findIndex(item => item.id === selectedPizzaId);
            if (selectedPizzaIndex !== -1) {
                cartItems[selectedPizzaIndex].extraToppings = existingToppings;
                customizeModel.savePizzas();
            }
        } else {
            console.error('No extra toppings paragraph found');
        }
    } else {
        console.error('No pizza selected for adding toppings');
    }
},

 // Metode for å tilbakestille størrelses- og toppings-inputene
 handleReset: function() {
    // Tilbakestill størrelses-inputen
    const sizeInputs = document.querySelectorAll('input[type="radio"][name="size"]');
    sizeInputs.forEach(input => {
        input.checked = false;
    });

    // Tilbakestill toppings-dropdown
    const toppingsDropdown = document.querySelector('.toppings-dropdown');
    toppingsDropdown.selectedIndex = 0; // Sett den første opsjonen som valgt
}



};



export { customizeController };