$(document).ready (function () {

    $("#civilite").change(function() {
        // pas encore
    });

    $("#nom, #prenom").keyup(function() {
        let valeur = $(this).val();
        valeur = valeur.replace(/[^A-Za-z-]/g, '');
        $(this).val(valeur);
        $("#identifiant").val(
            $("#nom").val() + "."
            +$("#prenom").val()
        );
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
        dateFormat: 'dd/mm/yy'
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

        if($("#mdp").val()!=$("#cmdp").val()){
            ok = false;
            $("#cmdp").css("border-color", "red");
        }
        $("#send").attr("disabled", !ok);
    });

   $("#send").on ("click", function(event) {
        event.preventDefault();
        let nom = $("#peusdo").val();
        let date = new Date($("#date").val());
        let jour = date.getDate();
        let mois = date.getMonth()+1;
        let annee = date.getFullYear();
        let ne = ($("#civilite").val()=="Mme") ? "née" : "né" ;
        $("body").html("<p>Bonjour "+ nom +
            ", vous êtes "+ne+" le " + jour+"/"+mois+"/"+annee+"<p>");
   });

});