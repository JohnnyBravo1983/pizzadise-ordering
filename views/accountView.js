/**
 * Author: Patrik Pastor, Henrik Paus Torgersen, Sebastian Jurkowski and Kristian Holte Thue
 * Date: 2024-05-19
 * This object represents the view layer for account-related operations.
 * @namespace accountView
 */
export const accountView = {
    
    /**
     * Toggles the display of form elements and buttons.
     * @param {HTMLElement} showElement - The element to be shown.
     * @param {HTMLElement} hideElement - The element to be hidden.
     * @param {HTMLElement[]} buttons - An array of buttons to be toggled.
     * @param {HTMLElement} toggleButton - The button that triggered the toggle.
     */
    toggleFormDisplay(showElement, hideElement, buttons, toggleButton) {
        showElement.style.display = showElement.style.display === 'none' ? 'block' : 'none';
        hideElement.style.display = 'none';
        buttons.forEach(button => {
            if (button !== toggleButton) {
                button.style.display = showElement.style.display === 'block' ? 'none' : 'block';
            }
        });
    },

    /**
     * Displays an alert message.
     * @param {string} message - The message to be displayed in the alert.
     */
    showAlert(message) {
        alert(message);
    }
}


