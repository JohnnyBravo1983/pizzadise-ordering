/**
 * Author: Henrik Paus Torgersen
 * Date: 2024-05-19
 * 
 * Event listener for the hamburger menu click event.
 * Toggles the visibility of the top navigation menu.
 *
 * @listens click
 * @param {Event} event - The click event.
 */
document.querySelector('.hamburger-menu').addEventListener('click', function() {
    /**
     * Toggles the 'how' class on the top navigation menu.
     * If the 'how' class is present, it is removed; otherwise, it is added.
     *
     * @function toggleMenu
     */
    document.querySelector('.top-nav ul').classList.toggle('show');
});