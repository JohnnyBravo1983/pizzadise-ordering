// Importer modellen
import { customizeModel } from '../models/customizeModel.js';







let selectedPizzaIndex = null; // Lagre indeksen til den valgte pizzaen for redigering

const customizeController = {

    getCartItems: function() {
        return customizeModel.pizzas; // Anta at handlekurvobjektene er lagret i customizeModel
    },

    // Metode for å lagre den valgte pizzaens indeks for redigering
    setSelectedPizzaIndex: function(index) {
        selectedPizzaIndex = index;
    },

    generatePizzaIds: function(cartItems) {
        cartItems.forEach((item, index) => {
            if (item.category === 'pizza') {
                item.id = `pizza-${index + 1}`;
                item.index = index; // Legg til en egenskap for indeksen til pizzaen
            } else {
                // Fjern id fra objekter som ikke er pizza
                delete item.id;
            }
        });
    },
    



handleSizeSelection: function(event) {
    const selectedSize = event.target.value;
    const selectedPizzaIndex = Array.from(document.querySelectorAll('input[name="edit-pizza"]')).findIndex(input => input.checked);
    console.log('selectedind: ' + selectedPizzaIndex);

    let cartItems = customizeController.getCartItems();

    if (selectedPizzaIndex !== -1) {
        cartItems[selectedPizzaIndex].size = selectedSize;
        customizeModel.savePizzas();

        // Oppdater visningen direkte her
        const sizeParagraph = document.querySelector('.selectedPizza').querySelectorAll('.pizza-size')[selectedPizzaIndex];
        if (sizeParagraph) {
            sizeParagraph.textContent = `Size: ${selectedSize}`;
        } else {
            console.error('Size paragraph not found');
        }
    } else {
        console.error('No pizza selected for size change');
    }
    customizeController.updateView();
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
            let cartItems = customizeController.getCartItems();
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
    customizeController.updateView();
    
},

// Metode for å tilbakestille størrelses- og toppings-inputene for alle pizzaer
handleReset: function() {
    // Tilbakestill størrelses-inputen for alle pizzaer
    const sizeInputs = document.querySelectorAll('input[type="radio"][name="size"]');
    sizeInputs.forEach(input => {
        input.checked = false;
    });

    // Tilbakestill allergier
    const allergiesInput = document.getElementById('allergies');
    allergiesInput.value = ''; // Sett verdien til tom streng

    // Hent handlekurvobjektene
    const cartItems = customizeController.getCartItems();

    // Tilbakestill størrelsen og toppings på alle pizzaer i handlekurven
    cartItems.forEach(item => {
        item.size = '';
        item.extraToppings = []; // Tilbakestill toppings til en tom liste
    });

    // Tilbakestill allergier i Local Storage
    localStorage.setItem('allergies', ''); // Sett verdien til tom streng

    customizeModel.savePizzas(); // Lagre endringene i Local Storage

    // Oppdater visningen direkte
    const selectedPizzaDiv = document.querySelector('.selectedPizza');

    // Gå gjennom alle pizza-divene og tilbakestill innholdet
    selectedPizzaDiv.querySelectorAll('.pizza-size').forEach(sizeParagraph => {
        sizeParagraph.textContent = 'Size: ';
    });
    selectedPizzaDiv.querySelectorAll('[id^="extra-toppings-"]').forEach(toppingsParagraph => {
        toppingsParagraph.textContent = 'Extra Toppings: '; // Tilbakestill ekstra toppings
        toppingsParagraph.dataset.extraToppings = ''; // Tilbakestill datasettet
    });
    customizeController.updateView();
},






   // Metode for å lagre allergier ved hjelp av customizeModel
   saveAllergies: function(allergies) {
    customizeModel.saveAllergies(allergies);
},

// Metode for å laste allergier ved hjelp av customizeModel
loadAllergies: function() {
    return customizeModel.loadAllergies();
},


calculateTotalPrice: function() {
    const cartItems = customizeModel.pizzas.filter(item => item.category === 'pizza');
    let totalPrice = 0;

    cartItems.forEach(item => {
        // Bruk basePrice som utgangspunkt
        let adjustedPrice = item.basePrice;
        if (item.size === 'small') {
            adjustedPrice *= 1.0;
        } else if (item.size === 'medium') {
            adjustedPrice *= 1.2;
        } else if (item.size === 'large') {
            adjustedPrice *= 1.5;
        }

        // Legg til prisen for ekstra pålegg
        item.extraToppings.forEach(topping => {
            // Anta at hver ekstra topping har en fast pris på 20
            adjustedPrice += 20;
        });

        // Legg til justert pris i totalprisen
        totalPrice += adjustedPrice;

        // Oppdater prisen til pizzaen i customizeModel
        const pizzaIndex = customizeModel.pizzas.findIndex(pizza => pizza.id === item.id);
        if (pizzaIndex !== -1) {
            customizeModel.updatePizzaPrice(pizzaIndex, adjustedPrice);
        } else {
            console.error('Pizza not found in customizeModel');
        }    
    });

    return totalPrice;
},





 // Metode for å oppdatere visningen etter endringer i handlekurven
 updateView: function() {
    // Oppdater totalprisen
    const totalPrice = this.calculateTotalPrice();
    let totalPriceParagraph = document.querySelector('#totalPrice');
    if (!totalPriceParagraph) {
        totalPriceParagraph = document.createElement('p');
        totalPriceParagraph.id = 'totalPrice';
        document.querySelector('.selectedPizza').appendChild(totalPriceParagraph);
    }
    totalPriceParagraph.textContent = `Total Price for all pizzas: ${totalPrice} NOK`;
},

validatePizzaSizesBeforeNext: function(event) {
    console.log("Validating pizza sizes..."); // Console.log for å bekrefte om valideringsfunksjonen kjører
    
    // Hent pizzaene fra Local Storage
    const cartItems = customizeController.getCartItems();

    // Sjekk om hver pizza har fått tildelt en størrelse
    const allPizzaSizesSelected = cartItems
        .filter(item => item.category === 'pizza') // Filtrer ut bare pizzaer
        .every(item => item.size); // Sjekk om hver pizza har en størrelse

    // Hvis ikke alle størrelser er valgt for pizzaene, vis en melding til brukeren
    if (!allPizzaSizesSelected) {
        alert("Please select a size for all pizzas before proceeding.");
        // Hindre standardoppførselen til "Next" knappen
        event.preventDefault();
        return; // Avslutt funksjonen hvis valideringen mislykkes
    }

    // Hvis alle størrelser er valgt for pizzaene, fortsett til neste steg
    console.log("All pizza sizes selected. Proceeding to next step...");
}











};



export { customizeController };