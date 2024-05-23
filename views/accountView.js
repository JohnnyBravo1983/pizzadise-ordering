export const accountView = {
    toggleFormDisplay(showElement, hideElement, buttons, toggleButton) {
        showElement.style.display = showElement.style.display === 'none' ? 'block' : 'none';
        hideElement.style.display = 'none';
        buttons.forEach(button => {
            if (button !== toggleButton) {
                button.style.display = showElement.style.display === 'block' ? 'none' : 'block';
            }
        });
    },

    showAlert(message) {
        alert(message);
    }
}


