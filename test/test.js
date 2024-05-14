function saveToLocalStorage() {
    var key = document.getElementById('key').value;
    var value = document.getElementById('value').value;
    localStorage.setItem(key, value);
    alert('Data saved to LocalStorage.');
}

function saveToSessionStorage() {
    var key = document.getElementById('key').value;
    var value = document.getElementById('value').value;
    sessionStorage.setItem(key, value);
    alert('Data saved to SessionStorage.');
}

function saveToCookie() {
    var key = document.getElementById('key').value;
    var value = document.getElementById('value').value;
    document.cookie = key + '=' + value + '; expires=Fri, 31 Dec 9999 23:59:59 GMT';
    alert('Data saved to Cookie.');
}

function getFromLocalStorage() {
    var key = document.getElementById('key').value;
    var value = localStorage.getItem(key);
    if (value) {
        alert('Value from LocalStorage: ' + value);
    } else {
        alert('No data found in LocalStorage for key: ' + key);
    }
}

function getFromSessionStorage() {
    var key = document.getElementById('key').value;
    var value = sessionStorage.getItem(key);
    if (value) {
        alert('Value from SessionStorage: ' + value);
    } else {
        alert('No data found in SessionStorage for key: ' + key);
    }
}

function getFromCookie() {
    var key = document.getElementById('key').value;
    var cookies = document.cookie.split(';');
    for (var i = 0; i < cookies.length; i++) {
        var cookie = cookies[i].trim();
        if (cookie.indexOf(key + '=') === 0) {
            var value = cookie.substring((key + '=').length, cookie.length);
            alert('Value from Cookie: ' + value);
            return;
        }
    }
    alert('No data found in Cookie for key: ' + key);
}
