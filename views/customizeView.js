// Importer kontrolleren
import { customizeController } from '../controllers/customizeController.js';



const customizeView = {

    


    
    handleEditRadioSelection: function(event) {
        const selectedPizzaIndex = event.target.value;
        customizeController.setSelectedPizzaIndex(selectedPizzaIndex);
    },

    handleSizeSelection: customizeController.handleSizeSelection,
    
    
    handleAddButtonClick: customizeController.handleAddButtonClick,

    handleFormReset: function(event) {
        event.preventDefault(); // Forhindrer standard oppførsel av skjemaet

        // Kjør reset-funksjonen som du vil lage senere
        customizeController.handleReset();

        // Eventuell annen logikk du vil ha når skjemaet sendes
    },

  // Metode for å håndtere innsending av allergier
handleAllergySubmit: function() {
    const allergiesInput = document.getElementById('allergies');
    const allergyText = allergiesInput.value.trim();

    // Lagre allergien ved hjelp av customizeController-metoden
    customizeController.saveAllergies(allergyText);

    // Vis en bekreftelsesmelding om at allergien ble lagt til
    const confirmationMessage = document.createElement('p');
    confirmationMessage.textContent = 'Allergy added successfully.';
    allergiesInput.parentNode.appendChild(confirmationMessage);

    // Fjern bekreftelsesmeldingen etter noen sekunder
    setTimeout(function() {
        confirmationMessage.remove();
    }, 3000); // Fjern meldingen etter 3 sekunder
}
    

  

};

// Metode for å oppdatere visningen basert på data fra Local Storage
function updateFromLocalStorage() {
    // Hent pizzaene fra Local Storage
    let cartItems = customizeController.getCartItems();
    console.log('itemsa:', JSON.stringify(cartItems, null, 2));

    // Sjekk om cartItems er et objekt og ikke en matrise og konverter det til en matrise hvis nødvendig
    if (typeof cartItems === 'object' && cartItems !== null && !Array.isArray(cartItems)) {
        cartItems = [cartItems];
    }

    // Generer unike ID-er til pizzaene
    customizeController.generatePizzaIds(cartItems);

    // Sjekk om cartItems er en matrise
    if (Array.isArray(cartItems)) {
        // Finn den valgtePizza-diven i HTML-en
        const selectedPizzaDiv = document.querySelector('.selectedPizza');

        // Tøm innholdet i selectedPizzaDiv for å klargjøre for ny visning
        selectedPizzaDiv.innerHTML = '';

        // Gå gjennom hver pizza i cartItems
        cartItems.forEach((item, index) => {
            // Sjekk om pizzaen tilhører kategorien 'pizza'
            if (item.category === 'pizza') {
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
                extraToppingsParagraph.textContent = "Extra Toppings: " + (item.extraToppings ? item.extraToppings.join(', ') : "");
                extraToppingsParagraph.dataset.extraToppings = item.extraToppings ? item.extraToppings.join(', ') : "";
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
            }    
        });
     // Beregn totalprisen
     const totalPrice = customizeController.calculateTotalPrice();
     // Finn det nye HTML-elementet for totalprisen
     let totalPriceParagraph = document.querySelector('#totalPrice');
     // Hvis elementet ikke finnes, opprett det
     if (!totalPriceParagraph) {
         totalPriceParagraph = document.createElement('p');
         totalPriceParagraph.id = 'totalPrice';
         selectedPizzaDiv.appendChild(totalPriceParagraph);
     }
     // Oppdater innholdet til det nye HTML-elementet med den beregnede totalprisen
     totalPriceParagraph.textContent = `Total Price for all pizzas: ${totalPrice} NOK`;
 } else {
     // Gi en feilmelding hvis cartItems ikke er en matrise
     console.error('cartItems is not an array:', cartItems);
 }
}





updateFromLocalStorage();


// Legg til hendelseslyttere til HTML-elementer
document.addEventListener('change', function(event) {
    if (event.target.name === 'size') {
        customizeView.handleSizeSelection(event);
    } else if (event.target.classList.contains('edit-pizza')) {
        customizeView.handleEditRadioSelection(event);
    }
});
document.querySelector('.add-button').addEventListener('click', customizeView.handleAddButtonClick);

// Legg til hendelseslytter for "Submit"-knappen
document.querySelector('.submit').addEventListener('click', customizeView.handleAllergySubmit);

// Legg til hendelseslytter for skjemainnsending
document.querySelector('.reset-button').addEventListener('click', customizeView.handleFormReset);

// Legg til en event listener på "Next" knappen
document.querySelector('.next').addEventListener('click', customizeController.validatePizzaSizesBeforeNext);




export { customizeView };