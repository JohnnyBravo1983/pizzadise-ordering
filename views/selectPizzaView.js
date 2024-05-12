/*
class SelectPizzaView {
    // Constructor to initialize the cartContainer element
    constructor() {
        this.cartContainer = document.querySelector('.shopping-cart-item');
        // Call the updateCartUI method immediately after creating an instance
        this.updateCartUI([]);
    }

    // Method to update the cart UI based on the cartItems data
    
    updateCartUI(cartItems) {
        // Clear the cart container
        this.cartContainer.innerHTML = '';
    
        // Convert object values to an array and then loop through each cart item
        Object.values(cartItems).forEach(item => {
            // Create a new div element for each cart item
            const cartItem = document.createElement('div');
    
            // Set inner HTML for the cart item with quantity, name, and remove button
            cartItem.innerHTML = `
                <p data-name="${item.name}">
                    <span class="quantity">${item.quantity}</span>x ${item.name}
                </p>
                <button class="button remove">Remove</button>
                <br>
                <br>
                <hr>
            `;
            
            // Append the cart item to the cart container
            this.cartContainer.appendChild(cartItem);
        });
    }
    




}
*/

window.showPizza = function(pizza) {
    const pizzaElement = document.createElement("div");
    pizzaElement.className = `individual-pizza ${pizza.category}`;
    
    const pizzaImage = document.createElement("img");
    pizzaImage.src = "../assets/images/Pizza-placeholder-img.jpg"; // Placeholder image
    pizzaImage.alt = "Pizza";

    const pizzaName = document.createElement("h3");
    pizzaName.textContent = pizza.name;

    const pizzaDescription = document.createElement("p");
    pizzaDescription.textContent = `${pizza.description}`; // Add description here

    const selectButton = document.createElement("button");
    selectButton.textContent = "Select";
    selectButton.classList.add("select-pizza-button"); // Add a class to the button
    

    // Append all elements to the pizza container
    pizzaElement.appendChild(pizzaImage);
    pizzaElement.appendChild(pizzaName);
    pizzaElement.appendChild(pizzaDescription);
    pizzaElement.appendChild(selectButton);

    document.querySelector(".pizza-container").appendChild(pizzaElement);
};

window.clearPizza = function() {
    document.querySelector(".pizza-container").innerHTML = "";
};
