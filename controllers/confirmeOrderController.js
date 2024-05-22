import { ShoppingCartModel } from '../models/confirmeOrderModel.js';
import { ShoppingCartView } from '../views/confirmeOrderView.js';
import { database } from '../controllers/firebaseConfig.js';
import { ref, push } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

const ShoppingCartController = {
    init: function() {
        const items = ShoppingCartModel.getData();
        console.log('Items: ' + JSON.stringify(items));
        const pizzas = items.filter(item => item.category === 'pizza');
        const saucesAndDrinks = items.filter(item => item.category !== 'pizza');
        ShoppingCartView.renderPizza(pizzas);
        ShoppingCartView.renderSauceAndDrinks(saucesAndDrinks);

        // Hent orderOption
        const orderOption = JSON.parse(ShoppingCartModel.getDataOrderOption()) || { type: '', price: 0 };
        console.log("Order option from controller:", orderOption); // Sjekk verdien av orderOption

        // Hent adressen
        const address = ShoppingCartModel.getAddress() || ""; // Sørg for at det alltid er en verdi
        console.log("Address from controller:", address); // Sjekk verdien av address

        // Bygg opp leveringsadressen som et objekt
        const deliveryAddress = { address: address, location: orderOption.type };
        console.log("Delivery address from controller:", deliveryAddress); // Sjekk verdien av deliveryAddress

        // Send leveringsadressen til view for å bli vist i HTML uten hermetegn
        ShoppingCartView.renderDeliveryOption(deliveryAddress);

        // Calculate total price including delivery cost
        const totalPrice = ShoppingCartModel.calculateTotalPrice(items);
        ShoppingCartView.renderTotalPrice(totalPrice);
        console.log("items ", items);

        // Get allergies
        const allergies = ShoppingCartModel.getAllergies();
        ShoppingCartView.renderAllergies(allergies);

        document.querySelector('.confirm-order').addEventListener('click', this.handleConfirmOrderClick.bind(this, items, deliveryAddress, totalPrice, allergies));
    },

    handleConfirmOrderClick: function(items, deliveryAddress, totalPrice, allergies) {
        const orderData = {
            items,
            deliveryAddress,
            totalPrice,
            allergies,  // Include allergies in the order data
            paymentMethod: 'Vipps',
            orderDate: new Date().toISOString()
        };

        const userEmail = localStorage.getItem('loggedInUserEmail');
        if (userEmail) {
            const sanitizedEmail = userEmail.replace(/\./g, ',');
            const ordersRef = ref(database, `users/${sanitizedEmail}/orders`);
            push(ordersRef, orderData)
                .then(() => {
                    alert('Your order has been placed. You can see the order in purchase history');
                    ShoppingCartModel.clearData(); // Clear local storage data
                    window.location.href = '../index.html'; // Redirect to index.html
                })
                .catch(error => {
                    console.error('Error saving order:', error);
                    alert('Failed to save order.');
                });
        } else {
            console.error('No logged-in user found.');
            alert('You need to be logged in to place an order.');
        }
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    ShoppingCartController.init();
});

export { ShoppingCartController };
