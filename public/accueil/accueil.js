
$(document).ready (function () {

    $("#connexion").click(function() {
        console.log('connexion');
        $.get('/loyalty-garden/connexion');
    });

    $("#inscription").click(function() {
        $.get('/loyalty-garden/inscription');
    });

});