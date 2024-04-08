$(document).ready (function () {

    $("#civilite").change(function() {
        $("#nomc").val(
            $("#civilite").val() + " "
            +$("#nom").val() + " "
            +$("#prenom").val()
        );
    });

    $("#nom, #prenom").keyup(function() {
        $("#nomc").val(
            $("#civilite").val() + " "
            +$("#nom").val() + " "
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

    let date = new Date();
    let jour = date.getDate();
    let mois = date.getMonth()+1;
    let annee = date.getFullYear();

    let dateMax = annee+"-"+mois+"-"+jour;
    let dateMin = (annee-100)+"-"+mois+"-"+jour;
    $("#date").attr('max',dateMax);
    $("#date").attr('min', dateMin);

    let champs = $("#nom, #prenom, #date, #mdp, #cmdp");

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
        let nom = $("#nomc").val();
        let date = new Date($("#date").val());
        let jour = date.getDate();
        let mois = date.getMonth()+1;
        let annee = date.getFullYear();
        let ne = ($("#civilite").val()=="Mme") ? "née" : "né" ;
        $("body").html("<p>Bonjour "+ nom +
            ", vous êtes "+ne+" le " + jour+"/"+mois+"/"+annee+"<p>");
   });

});