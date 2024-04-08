$(document).ready (function () {

    $("#connexion").click(function(data) {
        $.post('/loyalty-garden/connexion', data);
    });

    $("#inscription").click(function(data) {
        $.post('/loyalty-garden/inscription', data);
    });

});