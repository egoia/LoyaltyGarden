$(document).ready (function () {

    $("#amdp").change(function() {
        if($("#amdp").prop("checked")){
            $("#mdp").attr('type', 'text');
        }
        else {
            $("#mdp,").attr('type', 'password');
        }
    });

    $("#mdp").keyup(function() {
        let ok = true;
        if($(this).val().trim()==""){
            ok = false;
            $(this).css("border-color","red");
        }
        else {
            $(this).css("border-color","black");
        }
        $("#send").attr("disabled", !ok);
    });

   $("#send").on ("click", function(event) {
        event.preventDefault();
        let mdp = $("#mdp").val();
        $.post("http://127.0.0.1:8080/loyalty-garden/gerante", {mdp : mdp}, 
            function(data) {
                if(data) {
                    $("p").css("display","none");
                    $("#non_connectee").css("display","none");
                    $("#connectee").css("display","block");
                }
                else {
                    $("p").css("display","block");
                }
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

        $.get("http://127.0.0.1:8080/loyalty-garden/gerante/search", 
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