import { historyModel } from '../models/historyModel.js';
import { historyView } from '../views/historyView.js';

class historyController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.purchases = [];
        this.view.bindSortChange(this.handleSortChange.bind(this));

        const userEmail = this.getLoggedInUserEmail();
        if (userEmail) {
            this.model.getPurchases(userEmail, purchases => {
                this.purchases = purchases;
                const sortedPurchases = this.sortPurchases(this.purchases, 'date-desc'); // Sort by latest date
                this.view.renderPurchases(sortedPurchases);
            });
        } else {
            console.error('No logged-in user found.');
            alert('You need to be logged in to view purchase history.');
        }
    }

    getLoggedInUserEmail() {
        return localStorage.getItem('loggedInUserEmail');
    }

    handleSortChange(sortBy) {
        const sortedPurchases = this.sortPurchases(this.purchases, sortBy);
        this.view.renderPurchases(sortedPurchases);
    }

    sortPurchases(purchases, sortBy) {
        const sortedArray = Object.keys(purchases).map(key => purchases[key]);
        switch (sortBy) {
            case 'date-asc':
                sortedArray.sort((a, b) => new Date(a.orderDate) - new Date(b.orderDate));
                break;
            case 'date-desc':
                sortedArray.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
                break;
            case 'price-asc':
                sortedArray.sort((a, b) => parseFloat(a.totalPrice) - parseFloat(b.totalPrice));
                break;
            case 'price-desc':
                sortedArray.sort((a, b) => parseFloat(b.totalPrice) - parseFloat(a.totalPrice));
                break;
            default:
                break;
        }
        const sortedPurchases = {};
        sortedArray.forEach((purchase, index) => {
            sortedPurchases[`purchase${index + 1}`] = purchase;
        });
        return sortedPurchases;
    }
}

const model = new historyModel();
const view = new historyView();
new historyController(model, view);
