// Script à placer sur la chatbox et visible de tous sauf les invités //

const pref = window.matchMedia("(prefers-color-scheme: dark)").matches;

function toggleTheme(theme){
  document.documentElement.classList.remove('dark', 'light');
  document.documentElement.classList.add(theme);
}

document.addEventListener("DOMContentLoaded", function() { 
  var mode = localStorage.getItem('mode');

  if ((!mode && pref) || mode == 'dark') {
    document.documentElement.classList.remove('light');
    document.documentElement.classList.add('dark');
  }
  else {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
  }
  
});