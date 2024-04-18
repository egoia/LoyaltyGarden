$(document).ready (function () {

    $("#amdp").change(function() {
        if($("#amdp").prop("checked")){
            $("#mdp").attr('type', 'text');
        }
        else {
            $("#mdp,").attr('type', 'password');
        }
    });

    let champs = $("#email, #mdp");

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
        $("#send").attr("disabled", !ok);
    });

   $("#send").on ("click", function(event) {
        event.preventDefault();
        let email = $("#email").val();
        let mdp = $("#mdp").val();
        $.post("http://localhost:8080/loyalty-garden/connexion", { 
            mdp: mdp, 
            email: email
            }, function(data) {
                if(data) {
                    $("p").css("display","none");
                    $("#non_connecte").css("display","none");
                    $("#connecte").css("display","block");
                    window.location.href = '/loyalty-garden/shopping';
                }
                else {
                    $("p").css("display","block");
                }
            });
   });

});