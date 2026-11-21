// A placer sur toutes les pages et visible de tous y compris les invités //

document.addEventListener("DOMContentLoaded", function () {
  document.querySelector('.derpy_menu_bouton').addEventListener("click", function() {
    document.querySelector(".derpy_menu").classList.toggle('derpy_menu_open');
  });
});

document.addEventListener("click", function (e) {
  if (!e.target.closest(".derpy_menu_bouton") && !e.target.closest(".derpy_menu") && document.querySelector(".derpy_menu").classList.contains("derpy_menu_open")) {
    document.querySelector(".derpy_menu").classList.remove('derpy_menu_open');
  }
});
