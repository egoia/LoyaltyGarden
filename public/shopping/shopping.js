$(document).ready (function () {
    $("#deconnexion").click(function() {
        $("#connecte").css("display","none");
        $("#non_connecte").css("display","block");
        $.get("http://localhost:8080/loyalty-garden/deconnexion", {}, 
            function(data) {
                if(data) window.location.reload();
            });
    });
});