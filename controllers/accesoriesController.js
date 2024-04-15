
const accesoriesController = {

    handleDrinksSelection: function(event) {
        const selectedDrink = event.target.value;
        const paragraph = document.getElementById('drink');
        paragraph.textContent = `Drinks: ${selectedDrink}`;
    },
   
    handleAddButtonClick: function() {
    const drinksContainer = document.getElementById('Drinks');
    const newDropdown = document.createElement('select');
    newDropdown.className = 'accesories-dropdown';
    newDropdown.innerHTML = `
    <div class="quantity-container">
    <label for="quantity-input">Quantity: </label> 
    <input type="number" class="quantity-input"> 
</div>
<select class="accessories-dropdown">
    <option value="Cola">Cola</option>
    <option value="Fanta">Fanta</option>
    <option value="Sprite">Sprite</option>
    <option value="Burn">Burn</option>
</select>
<button class="add-button">Add new</button>
`;
    const uniqueID = `dropdown-${document.querySelectorAll('.accesories-dropdown').length + 1}`;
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

    drinksContainer.appendChild(dropdownWrapper);

  /*  const newParagraph = document.createElement('p');
    newParagraph.id = `drink-${uniqueID}`;
    newParagraph.textContent = "Drinks: ";
    document.querySelector('.selectedPizza').appendChild(newParagraph);  */

    newDropdown.addEventListener('change', function(event) {
        const selectedValue = event.target.value;
        document.getElementById(`drink-${uniqueID}`).textContent = `Drinks: ${selectedValue}`;
    });

    deleteButton.addEventListener('click', function() {
        dropdownWrapper.remove();
    //    document.getElementById(`drink-${uniqueID}`).remove();
    });
    }
};

export { accesoriesController };