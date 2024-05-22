// Author: Johnny Strømø , Lena Andersen 
// Date: 22 May 2024

// accountView.js

class ForcedLoginView {
    /**
     * Toggles the display of the form fields.
     * @param {HTMLElement} showField - The form field to be displayed.
     * @param {HTMLElement} hideField - The form field to be hidden.
     * @param {HTMLElement[]} buttons - The buttons to be updated.
     * @param {HTMLElement} activeButton - The button to be marked as active.
     */
    toggleFormDisplay(showField, hideField, buttons, activeButton) {
        showField.style.display = 'block';
        hideField.style.display = 'none';
        buttons.forEach(btn => btn.classList.remove('selected'));
        activeButton.classList.add('selected');
    }

    /**
     * Displays an alert message.
     * @param {string} message - The message to be displayed in the alert.
     */
    showAlert(message) {
        alert(message);
    }
}

// Exporting an instance of ForcedLoginView
export const forcedLoginView = new ForcedLoginView();