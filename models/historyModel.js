import { database } from '../controllers/firebaseConfig.js';
import { ref, onValue } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

/**
 * @author Kristian Holte Thue
 * @date 23-05-2024
 * A class representing the history model.
 * This class is responsible for fetching user's purchase history from either dummy data or Firebase.
 */
export class historyModel {
    /**
     * Creates an instance of historyModel.
     * @param {boolean} useDummyData - A flag indicating whether to use dummy data or Firebase.
     */
    constructor() {
        this.useDummyData = false;
    }

    /**
     * Fetches the user's purchase history.
     * If useDummyData is true, it returns dummy data.
     * If useDummyData is false, it fetches data from Firebase.
     * @param {string} userEmail - The email of the user.
     * @param {Function} callback - A callback function to handle the fetched data.
     * @returns {void}
     */
    getPurchases(userEmail, callback) {
        if (this.useDummyData) {
            const dummyData = {
                "purchase1": {
                    "purchaseDate": "2023-10-04",
                    "totalPrice": "34.95",
                    "items": [
                        { name: "Ham", type: "gluten-free", category: "pizza", description: "Ham og oregano. Contains: milk, wheat", price: 150, size: "Medium", extraToppings: [] },
                        { name: "Cola", category: "drinks", price: 50 }
                    ]
                    
                },
                "purchase2": {
                    "purchaseDate": "2023-10-05",
                    "totalPrice": "45.00",
                    "items": [
                        { name: "Pepperoni", type: "italian", category: "pizza", description: "Pepperoni and oregano. Contains: milk, wheat", price: 160, size: "Large", extraToppings: [] },
                        { name: "Fanta", category: "drinks", price: 50 },
                        { name: "Garlic", category: "sauce", price: 30 },
                        { name: "Mayo", category: "sauce", price: 30 }
                    ]
                },
                "purchase3": {
                    "purchaseDate": "2023-11-01",
                    "totalPrice": "65.00",
                    "items": [
                        { name: "Ham and Pepperoni", type: "lactose-free", category: "pizza", description: "Ham, pepperoni and oregano. Contains: milk, wheat", price: 200, size: "Large", extraToppings: [] },
                        { name: "Sprite", category: "drinks", price: 50 },
                        { name: "Burn", category: "drinks", price: 50 },
                        { name: "Ketchup", category: "sauce", price: 30 }
                    ]
                },
                "purchase4": {
                    "purchaseDate": "2023-11-10",
                    "totalPrice": "70.00",
                    "items": [
                        { name: "Tropical", type: "american", category: "pizza", description: "Pepperoni, pineapple and oregano. Contains: milk, wheat", price: 180, size: "Medium", extraToppings: [] },
                        { name: "Beef'n ham", type: "chicago", category: "pizza", description: "Marinated beef, ham and oregano. Contains: milk, wheat", price: 210, size: "Small", extraToppings: [] },
                        { name: "Garlic", category: "sauce", price: 30 }
                    ]
                },
                "purchase5": {
                    "purchaseDate": "2023-12-01",
                    "totalPrice": "90.00",
                    "items": [
                        { name: "Chicken dinner", type: "chicago", category: "pizza", description: "Marinated chicken, corn, leek and red pepper. Contains: milk, wheat, soya", price: 230, size: "Large", extraToppings: [] },
                        { name: "The green", type: "chicago", category: "pizza", description: "Avocado, red onion, marinated mushrooms, olives, cherry tomato, kale, mozzarella and Peppes cheese mixture. Contains: milk, wheat.", price: 160, size: "Medium", extraToppings: [] },
                        { name: "Burn", category: "drinks", price: 50 },
                        { name: "Mayo", category: "sauce", price: 30 }
                    ]
                }
            };
            callback(dummyData);
        } else {
            const sanitizedEmail = userEmail.replace(/\./g, ',');
            const dbRef = ref(database, `users/${sanitizedEmail}/orders`);
            onValue(dbRef, snapshot => {
                const data = snapshot.val();
                callback(data);
            });
        }
    }
}
