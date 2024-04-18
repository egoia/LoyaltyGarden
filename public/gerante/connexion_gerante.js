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
                    window.location.href = '/loyalty-garden/gerante';
                }
                else {
                    $("p").css("display","block");
                }
            });
   });

})