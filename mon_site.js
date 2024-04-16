const v = require('./Visiteur');
const express = require('express');
const app = express(); 
/* inclure les en-têtes CORS nécessaires dans 
ses répnonses HTTP pour autoriser les requêtes cross-origin*/
const cors = require('cors');
app.use(cors({
    origin: 'https://127.0.0.1:8080'
}));

async function run() {

    await v.connect();

    const express = require("express");
    const server = new express();
    server.use(express.urlencoded({extended:true}));
    server.set('views', 'public');
    server.use(express.static('public'));
    const PORT = 8080;

    server.get("/loyalty-garden", async function(req, res, next){
        res.sendFile("accueil.html", {root: 'public/accueil'});
    });

    server.get("/loyalty-garden/inscription", async function(req, res, next){
        res.sendFile("inscription.html", {root: 'public/inscription'});
    });

    server.post("/loyalty-garden/connexion", async function(req, res, next){
        let email = req.body.email;
        let mdp = req.body.mdp;
        if(await v.connexion(email, mdp)) {
            res.json(true);
        }
        else {
            res.json(false);
        }
    });

    server.get("/loyalty-garden/inscription", async function(req, res, next){
        res.sendFile("inscription.html", {root: 'public/inscription'});
    });

    server.post("/loyalty-garden/inscription", async function(req, res, next){
        let nom = req.body.nom;
        let prenom = req.body.prenom;
        let mdp = req.body.mdp;
        let email = req.body.email;
        let naissance = req.body.naissance;
        if(await v.inscription(nom, prenom, mdp, email, naissance)){
            res.json(true);
        }
        else {
            res.json(false);
        }
    });

    server.get("/loyalty-garden/connexion", async function(req, res, next){
        res.sendFile("connexion.html", {root: 'public/connexion'});
    });

    server.get("/loyalty-garden/shopping", async function(req, res, next){
        let data = {
            pots : await v.pots(),
            plantes : await v.plantes(),
            bouquets : await v.bouquets(),
            populaires : await v.populaires()
        }
        res.render('shopping/shopping.ejs', data);
    });

    server.listen(PORT, () => {
        console.log("Serveur demarré");
    });

}

run();