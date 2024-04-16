
$(document).ready (function () {

    $("#connexion").click(function() {
        window.location.href = '/loyalty-garden/connexion';
    });

    $("#connexion_g").click(function() {
        window.location.href = '/loyalty-garden/gerante';
    });

    $("#deconnexion").click(function() {
        $("#connecte").css("display","none");
        $("#non_connecte").css("display","block");
        $.post("http://127.0.0.1:8080/loyalty-garden/deconnexion", {}, 
            function() {});
    });

});