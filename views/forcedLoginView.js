// Author: Johnny Strømø , Lena Andersen 
// Date: 22 May 2024

// accountView.js

class ForcedLoginView {
    toggleFormDisplay(showField, hideField, buttons, activeButton) {
        showField.style.display = 'block';
        hideField.style.display = 'none';
        buttons.forEach(btn => btn.classList.remove('selected'));
        activeButton.classList.add('selected');
    }

    showAlert(message) {
        alert(message);
    }
}

export const forcedLoginView = new ForcedLoginView();
