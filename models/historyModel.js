export class historyModel {
    constructor() {
        this.useDummyData = true;  // Ensure this is set to true to use dummy data
        if (!this.useDummyData) {
            // Initialize Firebase only if not using dummy data
            const { database } = require("../controllers/firebaseConfig.js");
            const { ref, onValue } = require('https://cdn.skypack.dev/firebase/database');
            this.dbRef = ref(database, 'purchases/');
        }
    }

    getPurchases(callback) {
        if (this.useDummyData) {
            // Providing hardcoded dummy data
            const dummyData = {
                "purchase1": {
                    "purchaseDate": "2023-10-04",
                    "totalPrice": "34.95",
                    "items": [
                        { name: "Ham and Pepperoni", category: "lactose-free", price: 200 },
                        { name: "Cola", category: "drinks", price: 50 }
                    ]
                },
                "purchase2": {
                    "purchaseDate": "2023-10-05",
                    "totalPrice": "45.00",
                    "items": [
                        { name: "Pepperoni", category: "meat", price: 300 },
                        { name: "Root Beer", category: "drinks", price: 50 },
                        { name: "Garlic Bread", category: "accessory", price: 100 },
                        { name: "Chicken Wings", category: "accessory", price: 150 }
                    ]
                }
            };
            console.log('Dummy data to be sent to view:', dummyData); // Debugging log
            // Immediately invoking the callback with dummy data
            callback(dummyData);
        } else {
            // Fetching data from Firebase
            onValue(this.dbRef, snapshot => {
                const data = snapshot.val();
                callback(data);
            });
        }
    }
}
