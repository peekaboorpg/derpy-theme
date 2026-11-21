// A placer sur toutes les pages et visibles de tous SAUF invités //

window.onload = (event) => {
  var e= $(".mainmenu .new-message").text();
  var n= +e.replace(/^([1-9][0-9]*) .*$/,"$1");
  
  if(n > 0){
    document.querySelector(".derpy_mp a").classList.add("derpy_new_mp");
	document.querySelector(".derpy_mp a").innerHTML = '<i class="fa-solid fa-envelope"></i><span>'+ n +'</span>';
  }
  
};