const v = require('./Visiteur');


async function run() {

    await v.connect();

    const express = require("express");
    const server = new express();
    server.use(express.urlencoded({extended:true}));
    server.use(express.static('public'));
    const PORT = 8080;

    server.get("/loyalty-garden", async function(req, res, next){
        res.sendFile("accueil.html", {root: 'public/accueil'});
    });

    server.get("/loyalty-garden/inscription", async function(req, res, next){
        res.sendFile("inscription.html", {root: 'public/inscription'});
    });

    server.get("/loyalty-garden/connexion", async function(req, res, next){
        console.log('lalalalalalla');
        res.sendFile("connexion.html", {root: 'public/connexion'});
    });

    server.listen(PORT, () => {
        console.log("Serveur demarré");
    });

}

run();