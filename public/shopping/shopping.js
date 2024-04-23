$(document).ready (function () {

    $("#deconnexion").click(function() {
        $.get("http://localhost:8080/loyalty-garden/deconnexion", {}, 
            function(data) {
                if(data) window.location.reload();
            });
    });

    $("#panier").click(function() {
        window.location.href = '/loyalty-garden/panier';
    });
    
});