const selectElement = document.querySelector('.toppings-dropdown');

            selectElement.addEventListener('change', (event) => {
              const paragraph = document.getElementById('pizzaName');
              paragraph.textContent = event.target.value;
            });