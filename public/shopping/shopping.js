$(document).ready (function () {

    function tourne() {
        $('#text_anniv').animate({left: '-100%'}, 8000, 'linear', function() {
            $(this).css('left', '100%');
            tourne();
        });
    }

    const jsConfetti = new JSConfetti();
    let anniversaire = function() {
        $.get("http://localhost:8080/loyalty-garden/anniversaire", {},
            function(data) {
                if(data[0]) {
                    $("#anniversaire").show();
                    $("#anniversaire").html("<p id='text_anniv'>\
                                            Joyeux anniversaire "+data[1]+"\
                                             ! Nous vous souhaitons\
                                             tous nos meilleurs voeux</p>");
                    tourne();
                    jsConfetti.addConfetti({
                        emojis: ['🎈','🎉','🎊','💐', '🌷', '✨', '💫', '🌸'],
                    }).then(() => jsConfetti.addConfetti())
                }
            }
        );
    };

    anniversaire();

    $("#deconnexion").click(function() {
        $.get("http://localhost:8080/loyalty-garden/deconnexion", {}, 
            function(data) {
                if(data) window.location.reload();
            });
    });

    $("#panier").click(function() {
        window.location.href = '/loyalty-garden/panier';
    });

    $("#fond_header").click(function() {
        window.location.reload();
    });

    $("#panier").hover(
        function() {
            $(this).stop().animate({height : "70px", width : "70px"}, 100);
        }, 
        function() {
            $(this).stop().animate({height : "60px", width : "60px"}, 100);
        });
    
});