import { database } from '../controllers/firebaseConfig.js';
import { ref, onValue } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';

export class historyModel {
    constructor() {
        this.useDummyData = false;  // Ensure this is set to false to fetch real data
    }

    getPurchases(userEmail, callback) {
        if (this.useDummyData) {
            // Providing hardcoded dummy data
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
            console.log('Dummy data to be sent to view:', dummyData); // Debugging log
            callback(dummyData);
        } else {
            const sanitizedEmail = userEmail.replace(/\./g, ',');
            const dbRef = ref(database, `users/${sanitizedEmail}/orders`);
            onValue(dbRef, snapshot => {
                const data = snapshot.val();
                // Convert data to an array with keys to match the view's expected format
                const purchases = Object.keys(data).map(key => ({
                    ...data[key],
                    purchaseDate: data[key].orderDate // Ensure correct date field is used
                }));
                callback(purchases);
            });
        }
    }
}