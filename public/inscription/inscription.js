$(document).ready (function () {

    $("#cnx").click(function(event) {
        event.preventDefault();
        window.location.href = '/loyalty-garden/connexion';
    });

    $("#nom, #prenom").keyup(function() {
        let valeur = $(this).val();
        valeur = valeur.replace(/[^A-Za-z-]/g, '');
        $(this).val(valeur);
        $("#identifiant").val(
            $("#civilite").val()+" "
            +$("#nom").val() + " "
            +$("#prenom").val()
        );
    });

    $("#mdp").keyup(function() {
        // interdire les vides dans le mot de passe
        let valeur = $(this).val();
        valeur = valeur.replace(/\s/g, '');
        $(this).val(valeur);
    });

    $("#amdp").change(function() {
        if($("#amdp").prop("checked")){
            $("#mdp, #cmdp").attr('type', 'text');
        }
        else {
            $("#mdp, #cmdp").attr('type', 'password');
        }
    });

    let dateMin = new Date(1900, 0, 1);
    let dateMax = 0;

    $("#date").datepicker({
        minDate: dateMin,
        maxDate: dateMax,
        dateFormat: 'dd/mm/yy',
        changeYear: true
    });

    let champs = $("#nom, #prenom, #date, #mdp, #cmdp, #email");

    champs.keyup(function() {
        let ok = true;
        champs.each(function() {
            if($(this).val().trim()==""){
                ok = false;
                $(this).css("border-color","red");
            }
            else {
                $(this).css("border-color","black");
            }
        });

        if($("#mdp").val().length < 5) {
            ok = false;
            $("#mdp").css("border-color", "red");
        }

        if($("#mdp").val()!=$("#cmdp").val()){
            ok = false;
            $("#cmdp").css("border-color", "red");
        }

        $("#send").attr("disabled", !ok);
    });

   $("#send").on ("click", function(event) {
        event.preventDefault();
        let civilite = $("#civilite").val();
        let f = (civilite == "Mme") ? "e" : "";
        let nom = $("#nom").val();
        let prenom = $("#prenom").val(); 
        let mdp = $("#mdp").val();
        let email = $("#email").val();
        // récuperer la date et la convertir au format sql
        let dateParts = $("#date").val().split('/');
        let jour = parseInt(dateParts[0]);
        let mois = parseInt(dateParts[1]);
        let annee = parseInt(dateParts[2]);
        // conversion
        let naissance = annee+"-"+mois+"-"+jour;
        $.post("http://127.0.0.1:8080/loyalty-garden/inscription", { 
            nom: nom,
            prenom: prenom,
            mdp: mdp, 
            email: email,
            naissance: naissance
            }, function(data) {
                if(data) {
                    $("#non_inscrit").css("display","none");
                    $("#inscrit").html("");
                    $("#inscrit").append("<p>Bienvenu"+f+" parmi nous, "+prenom+" !<br>"+"</p>");
                    $("#cnx").css("display","block");
                    $("#inscrit").css("display","block");
                }
                else {
                    $("p").css("display","block");
                }
            });
   });

});