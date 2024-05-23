/*
 * @author Johnny Strømø,  Lena Andersen
 * @date 23-05-2024
 */

class ForcedLoginView {
    /**
     * Toggles the display of two form fields and adds a 'elected' class to the active button.
     * @param {HTMLElement} showField - The form field to be displayed.
     * @param {HTMLElement} hideField - The form field to be hidden.
     * @param {HTMLElement[]} buttons - An array of buttons to be updated.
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

/**
 * An instance of the ForcedLoginView class.
 * @type {ForcedLoginView}
 */
export const forcedLoginView = new ForcedLoginView();
