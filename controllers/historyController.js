import { historyModel } from '../models/historyModel.js';
import { historyView } from '../views/historyView.js';

/**
 * @author Kristian Holte Thue
 * @date 23-05-2024
 * Controller for the purchase history feature.
 * Manages interactions between the model and view.
 */
class historyController {
    /**
     * Constructor for the historyController.
     * Initializes the model, view, and binds event listeners.
     * @param {historyModel} model - The model for purchase history data.
     * @param {historyView} view - The view for displaying purchase history.
     */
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

    /**
     * Retrieves the email of the currently logged-in user from local storage.
     * @returns {string} - The email of the logged-in user.
     */
    getLoggedInUserEmail() {
        return localStorage.getItem('loggedInUserEmail');
    }

    /**
     * Handles the sort change event by sorting the purchases and re-rendering the view.
     * @param {string} sortBy - The sorting criteria (e.g., 'date-asc', 'price-desc').
     */
    handleSortChange(sortBy) {
        const sortedPurchases = this.sortPurchases(this.purchases, sortBy);
        this.view.renderPurchases(sortedPurchases);
    }

    /**
     * Sorts the purchases based on the given criteria.
     * @param {Object} purchases - The purchases to be sorted.
     * @param {string} sortBy - The sorting criteria (e.g., 'date-asc', 'price-desc').
     * @returns {Object} - The sorted purchases.
     */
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
