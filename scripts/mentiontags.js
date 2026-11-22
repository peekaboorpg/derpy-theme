// Script à placer sur les sujets et visible de tous y compris les invités //

document.addEventListener("DOMContentLoaded", function () {
    const mentions = '.mentiontag', /*-class des liens à checker-*/
        nomTooltip = '.derpy_tltp_name', /*-sélecteur du nom d'utilisateur sur la page /ajax-*/
        cacheTime = 1 * 60 * 60 * 1000, /*-temps de cache, 1h par défaut-*/
        date = +new Date(),
        parser_mtn = new DOMParser();

    /*-Pour chaque lien qui a mentiontag comme class-*/
    document.querySelectorAll(mentions).forEach((mtn) => {
        let id = mtn.getAttribute("href").replace(/.*?\/u/, ''); /*-Récupérer l'id du membre sur le lien mentiontag-*/

        /*-S'il existe un avatar pour cet id dans le localStorage et que la date de stockage est inférieure à 1h, alors-*/
        if ((localStorage.getItem('mentionGroup_' + id) !== null) && (localStorage.getItem('mentionGroup_' + id + '_exp') > date - cacheTime)) {

            /*-Stocker la class du groupe dans une variable-*/
            let groupe = localStorage.getItem('mentionGroup_' + id);

            /*-Appliquer la class du groupe au lien mentiontag-*/
            mtn.classList.add(groupe);

        } else {

            /*-Sinon récupérer les données du le tooltip correspondant au membre taggé-*/
            fetch('/ajax/index.php?f=m&user_id=' + id)
            .then(function (response) {
                return response.text();
            })
            .then(function (data) {
                const doc_mtn = parser_mtn.parseFromString(data, "text/html");

                /*-Récupérer la couleur de groupe dans une variable-*/                
                let classes = doc_mtn.querySelector(nomTooltip + ' span').classList[0];

                /*-S'il y a un avatar et une class de groupe-*/
                if (classes != undefined) {

                    /*-Ajouter la class du groupe sur le lien mentiontag-*/
                    mtn.classList.add(classes);

                    /*-Stocker la class de groupe dans le localStorage ainsi que l'heure du stockage-*/
                    localStorage.setItem('mentionGroup_' + id + '_exp', date);
                    localStorage.setItem('mentionGroup_' + id, classes);
                }
            });
        }
    });
});