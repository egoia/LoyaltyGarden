$(document).ready (function () {

    $("#deconnexion").click(function() {
        $("#connecte").css("display","none");
        $("#non_connecte").css("display","block");
        $.get("http://localhost:8080/loyalty-garden/deconnexion", {}, 
            function(data) {
                if(data) window.location.reload();
            });
    });

    $("#inscription").click(function() {
        window.location.href = '/loyalty-garden/inscription';
    });

    let maj = function() {
        let nom_entier = $("#query").val();
        let mots = nom_entier.split(' ');
        let prenom = "";
        let nom = "";
        if (mots.length > 0) {
        prenom = mots[0];
        }
        if (mots.length > 1) {
        nom = mots[1];
        }

        $.get("http://localhost:8080/loyalty-garden/gerante/search", 
            {prenom : prenom, nom : nom},
            function(data) {
                $("#results").html("");
                for (let p of data) {
                    $("#results").append($("<li>"+p.prenom+" "+p.nom+"</li>"));
                }
            }
        );
    };

    $("#query").on('keyup',(maj));

});