const v = require('./Visiteur');
const mot_de_passe = "gerante";
let gerante = false;
let connecte = false;
let client = -1;

async function run() {

    await v.connect();

    const express = require("express");
    /* inclure les en-têtes CORS nécessaires dans 
    ses répnonses HTTP pour autoriser les requêtes cross-origin*/
    const cors = require('cors');
    const server = new express();
    server.use(express.json());
    server.use(express.urlencoded({extended:true}));
    server.set('views', 'public');
    server.use(express.static('public'));
    server.use(cors({
        origin: 'https://127.0.0.1:8080'
    }));
    const PORT = 8080;

    server.get("/loyalty-garden/gerante/search", async function(req, res, next) {
        if(gerante) {
            let prenom = req.query.prenom;
            let nom = req.query.nom;
            if (prenom===undefined || nom===undefined) {
                res.json([]);
            }
            else {
                let research = await v.recherche(prenom, nom);
                res.json(research);
            }
            next();
        }
    });

    server.get("/loyalty-garden/gerante", async function(req, res, next){
        if (!gerante && !connecte) {
            res.sendFile("gerante.html", {root: 'public/gerante'});
        }
    });

    server.post("/loyalty-garden/gerante", async function(req, res, next) {
        let bool = req.body.mdp === mot_de_passe;
        if (bool) {
            gerante = true;
            res.json(true);
        }
        else {
            res.json(false);
        }
    });

    server.get("/loyalty-garden", async function(req, res, next){
        res.sendFile("accueil.html", {root: 'public/accueil'});
    });

    server.post("/loyalty-garden/connexion", async function(req, res, next){
        if(!connecte) {
            let email = req.body.email;
            let mdp = req.body.mdp;
            let tab = await v.connexion(email, mdp);
            if(tab[0]) {
                connecte = true;
                client = tab[1];
                res.json(true);
            }
            else {
                res.json(false);
            }
        }
    });

    server.get("/loyalty-garden/inscription", async function(req, res, next){
        if(gerante){
            res.sendFile("inscription.html", {root: 'public/inscription'});
        }
    });

    server.post("/loyalty-garden/gerante/inscription", async function(req, res, next){
        if(gerante) {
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
        }
    });

    server.get("/loyalty-garden/connexion", async function(req, res, next){
        if(!connecte){
            res.sendFile("connexion.html", {root: 'public/connexion'});
        }
        else {
            res.redirect("/loyalty-garden");
        }
    });

    server.post("/loyalty-garden/deconnexion", async function(req, res) {
        connecte = false;
        gerante = false;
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