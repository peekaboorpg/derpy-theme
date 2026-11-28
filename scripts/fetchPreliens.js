// A placer sur l'index et visible de tous y compris les invités //

document.addEventListener("DOMContentLoaded", function () {
  const forum = '/f5-preliens', /*-URL du sous-forum des préliens-*/
    liste = '.derpy_preliens_liste ul',
    topics = '.derpy_tpclist_topicbloc',
    lientitre = '.topictitle',
    notes = 'folder_sticky',
    annonces = 'folder_announce',
    parser = new DOMParser();

  let topic = "",
    link = "",
    title = "";


    function fetchPreliens(listesujets){
      listesujets.forEach((sujet) => {
        if (!sujet.classList.contains(notes) && !sujet.classList.contains(annonces)) {

          topic = document.createElement('LI');
          link = sujet.querySelector(lientitre).getAttribute('href');
          title = sujet.querySelector(lientitre).innerText;

          title = title.split(' - ');

          topic.innerHTML = '<a href="' + link + '"><span class="derpy_prelien_groupe">' + title[0] + '</span> · <span class="derpy_prelien_genre">' + title[1] + '</span> · ' + title[2] + '</a>';

          document.querySelector(liste).append(topic);

        }
      });
    }

  fetch(forum)
    .then(function (response) {
      return response.text();
    })
    .then(function (data) {
      let doc = parser.parseFromString(data, "text/html");
      let sujets = doc.querySelectorAll(topics);
      fetchPreliens(sujets);

      let pages = doc.querySelectorAll('.derpy_sujs_outils:has(+ .derpy_tpclist_bloc) .pagination > span > a:not(.pag-img)');
      if (pages != null && pages.length != 0) {
        pages.forEach((page) => {

          fetch(page)
            .then(function (response) {
              return response.text();
            })
            .then(function (data) {
              let docPage = parser.parseFromString(data, "text/html");
              let sujetsPage = docPage.querySelectorAll(topics);
              fetchPreliens(sujetsPage);
            });

        });
      }
      
    });

});