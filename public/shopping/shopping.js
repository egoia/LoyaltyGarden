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

    $("form").submit(function(event){
        event.preventDefault();
        let form = $(this);
        let image = $(this).closest(".produit").find("#img");
        let new_image = "<img id='anim-image' src='"+image.attr('src')+"' alt='image'>";
        $("body").append(new_image);
        let new_position = image.offset();
        $("#anim-image").css({
            position: "absolute",
            width: "auto",
            height: image.height(),
            top : new_position.top,
            left: new_position.left,
            opacity:"0.5"
        });
        let position_panier = $("#panier").offset()
        $("#anim-image").animate({
            top : position_panier.top,
            left : position_panier.left,
            height :"5px"
        },1000, function(){
            $(this).remove();
            //location.reload();
            let id = form.find('[name="id"]').val();
            let categorie = form.find('[name="categorie"]').val();
            let pot = form.find('[name="choix-pot"]').val();
            let couleur= form.find('[name="choix-couleur"]').val()
            $.post("http://localhost:8080/loyalty-garden/shopping", {
                id:id,
                categorie:categorie,
                pot:pot,
                couleur:couleur
            }, 
                function(data) {
                    if(data) window.location.reload();
                }
            );
        });
    });
    
});