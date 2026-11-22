// A placer sur toutes les pages et visible de tous y compris les invités //
document.addEventListener("DOMContentLoaded", function () {

  const forum_anns = '/f4-petites-annonces', /*-URL du sous-forum des petites annonces-*/
    liste_anns = '.derpy_ann_liste',
    topics_anns = '.derpy_tpclist_topicbloc',
    lientitre_anns = '.topictitle',
    description_anns = '.derpy_tpclist_desctopic',
    auteur_anns = '.derpy_tpclist_auteur',   
    notes_anns = 'folder_sticky',
    annonces_anns = 'folder_announce',
    defaut_anns = 'quelques rps',
    parser_anns = new DOMParser();
  
  let topic_anns = "",
      link_anns = "",
      desc_anns = "",
      author_anns = "";
  
  fetch(forum_anns)
    .then(function (response) {
        return response.text();
    })
    .then(function (data) {
        const doc_anns = parser_anns.parseFromString(data, "text/html");
        const anns = doc_anns.querySelectorAll(topics_anns);

        anns.forEach((ann) => {

          if (!ann.classList.contains(notes_anns) && !ann.classList.contains(annonces_anns)){
        
            topic_anns = document.createElement('LI');
            link_anns = ann.querySelector(lientitre_anns).getAttribute('href');
            desc_anns = ann.querySelector(description_anns).innerText;
            author_anns = ann.querySelector(auteur_anns + ' strong').innerText;
            
            author_anns = author_anns.split(' ');
            
            if (desc_anns == ''){
                desc_anns = defaut_anns;
            }
            
            topic_anns.innerHTML = '<strong>' + author_anns[0] + '</strong> recherche <a href="' + link_anns + '">' + desc_anns + '</a>';

            document.querySelector(liste_anns).append(topic_anns);
          
          }

        });

    });
  
});