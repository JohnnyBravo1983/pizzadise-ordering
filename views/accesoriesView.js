// View logic for updating the UI
function addAccessoryItem(accessoriesContainer) {
    const newAccessoryItem = document.createElement('div');
    newAccessoryItem.classList.add('accessory-item');
    newAccessoryItem.innerHTML = `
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
    accessoriesContainer.appendChild(newAccessoryItem);
}

export { addAccessoryItem };
