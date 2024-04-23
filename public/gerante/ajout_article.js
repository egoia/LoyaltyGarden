$(document).ready (function () {

    $("#nom").keyup(function() {
        let valeur = $(this).val();
        valeur = valeur.replace(/[^A-Za-z- éàçêè'ô]/g, '');
        if(valeur.length>0){
            valeur = valeur[0].toUpperCase() 
                    + valeur.substring(1).toLowerCase();
        }
        $(this).val(valeur);
    });

    $("#retour").click(function(event) {
        window.location.href = '/loyalty-garden/gerante';
    });

    $("#prix").keyup(function() {
        let valeur = $(this).val();
        valeur = valeur.replace(/[^0-9]/g, '');
        $(this).val(valeur);
    });

    let champs = $("#nom, #prix");

    champs.keyup(function() {
        let ok = true;
        // vérifier que les champs sont bien remplis
        champs.each(function() {

            if($(this).val().trim()==""){
                ok = false;
                $(this).css("border-color","red");
            }
            else {
                $(this).css("border-color","black");
            }
        });

        if($("#file").files && $("#file").files.length===0) {
            ok = false;
        }

        $("#send").attr("disabled", !ok);
    });

   $("#send").on ("click", function(event) {
        event.preventDefault();
        let categorie = $("#categorie").val();
        let nom = $("#nom").val();
        let prix = $("#prix").val();
        let photo = $("#file").val().split('/').pop();
        photo = "/shopping/produits/"+photo;
        $.post("http://localhost:8080/loyalty-garden/gerante/ajout_article", { 
            nom : nom,
            categorie : categorie,
            prix : prix,
            photo : photo
            }, function(data) {
                if(data) {
                    $("#nom_existe").css("display","none");
                    $("#non_ajoute").css("display","none");
                    $("#ajoute").css("display","block");
                    $("#ajoute").append("Nouveau produit ajouté avec succès.\
                                        <br><br>\
                                        Nom : "+nom+"<br>\
                                        Prix : "+prix+"<br>\
                                        Catégorie : "+categorie+"<br><br><br>\
                                        <img id='img_prod' src='/ressources/plant-8607285_960_720.png"+"'>");
                    $("#img_prod").css("height","auto");
                    $("#img_prod").css("width","90%");
                }
                else {
                    $("#nom_existe").css("display","block");
                }
            });
   });

})