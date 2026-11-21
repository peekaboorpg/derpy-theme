// A placer sur toutes les pages et visible de tous y compris les invités //

document.addEventListener("DOMContentLoaded", function () {
    let switched = document.querySelector('#mode');

    switched.addEventListener("change", function () {
        if (switched.checked == true) {
            document.documentElement.classList.remove('light');
            document.documentElement.classList.add('dark');
            localStorage.setItem('mode', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            document.documentElement.classList.add('light');
            localStorage.setItem('mode', 'light');
        }
    });

    if ((!mode && pref) || mode == 'dark') {
        switched.checked = true;
    } else {
        switched.checked = false;
    }
	
});