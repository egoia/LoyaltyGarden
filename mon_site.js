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
        origin: 'https://localhost:8080'
    }));
    const PORT = 8080;

    const multer = require('multer');
    const upload = multer({dest : 'uploads/'});

    server.get("/loyalty-garden/gerante/search", async function(req, res, next) {
        if(gerante) {
            let prenom = req.query.prenom;
            let nom = req.query.nom;
            let research;
            if (prenom===undefined || nom===undefined) {
                research = await v.rechercheMembre("");
            }
            else {
                research = await v.rechercheMembre(prenom, nom);
            }
            res.json(research);
        }
    });

    server.get("/loyalty-garden/gerante", async function(req, res, next){
        if (!gerante && !connecte) {
            res.sendFile("connexion_gerante.html", {root: 'public/gerante'});
        }
        else if(gerante) {
            res.sendFile("gerante.html", {root: 'public/gerante'});
        }
        else {
            res.redirect("/loyalty-garden/shopping");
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
        if(!connecte && !gerante) 
            res.sendFile("accueil.html", {root: 'public/accueil'});
        else if (connecte)
            res.redirect("/loyalty-garden/shopping");
        else 
            res.redirect("/loyalty-garden/gerante");
    });

    server.post("/loyalty-garden/connexion", async function(req, res, next){
        if(!connecte && !gerante) {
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
        else {
            res.redirect("/loyalty-garden/shopping");
        }
    });

    server.post("/loyalty-garden/gerante/inscription", async function(req, res){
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

    server.get("/loyalty-garden/ajout_article", async function(req, res){
        if(gerante){
            res.sendFile("ajout_article.html", {root: 'public/gerante'});
        }
        else {
            res.redirect("/loyalty-garden/shopping")
        }
    });

    let vrai_chemin = function(chemin) {

    }

    server.post('/upload', upload.single('file'), (req, res) => {
        // Récupère le chemin du fichier uploadé
        const filePath = req.file.originalname;
        // Définit le nom de fichier pour le téléchargement
        const destinationPath = '/shopping/produits';
        // Copie le fichier vers l'emplacement de destination
        fs.copyFile(filePath, path.join(destinationPath, req.file.originalname), (err) => {
            if (err) {
                console.error('Erreur lors du déplacement du fichier :', err);
                res.status(500).send('Une erreur est survenue lors du déplacement du fichier.');
            } else {
                console.log('Fichier déplacé avec succès');
                res.send('Fichier téléchargé et déplacé avec succès');
            }
        });
    });
      

    server.post("/loyalty-garden/gerante/ajout_article", async function(req, res){
        if(gerante) {
            let nom = req.body.nom;
            let prix = req.body.prix;
            let categorie = req.body.categorie;
            let photo = req.body.photo;
            if(await v.ajoutProduit(categorie, nom, prix, photo)){
                res.json(true);
            }
            else {
                res.json(false);
            }
        }
    });

    server.post("/loyalty-garden/suppProduit", async function(req, res) {
        if(gerante) {
            res.json(await v.suppProduit(req.body.id));
        }
    });

    server.post("/loyalty-garden/suppMembre", async function(req, res) {
        if(gerante) {
            res.json(await v.suppMembre(req.body.id));
        }
    });

    server.post("/loyalty-garden/modifPoints", async function(req, res){
        if (gerante) {
            res.json(await v.modifPoints(+req.body.pts, req.body.id));
        }
    });

    server.post("/loyalty-garden/gerante/search2", async function(req, res){
        if(gerante) {
            let nom = req.body.nom;
            let research = [];
            if (nom===undefined) {
                research = await v.rechercheProduit("");
            }
            else {
                research = await v.rechercheProduit(nom);
            }
            res.json(research);
        }
    });

    server.get("/loyalty-garden/connexion", async function(req, res, next){
        if(!connecte && !gerante){
            res.sendFile("connexion.html", {root: 'public/connexion'});
        }
        else if (connecte) {
            res.redirect("/loyalty-garden/shopping");
        }
        else {
            res.redirect("/loyalty-garden/gerante");
        }
    });

    server.get("/loyalty-garden/deconnexion", async function(req, res) {
        connecte = false;
        gerante = false;
        res.json(true);
    });

    server.get("/loyalty-garden/shopping", async function(req, res, next){
        if(connecte) {
            let data = {
                pots : await v.pots(),
                plantes : await v.plantes(),
                bouquets : await v.bouquets(),
                populaires : await v.populaires(),
                recommandations : await v.recommandation(client),
                restant : (await v.pointsClient(client))-(await v.prixPanier(client))
            }
            res.render('shopping/shopping.ejs', data);
        }
        else {
            res.redirect("/loyalty-garden");
        }
    });

    server.post("/loyalty-garden/shopping",async function(req,res,next){
        if(connecte){
            let id = req.body["id"];
            if(req.body["categorie"]=='plante'){
                let pot = await v.nomToID("Pot "+ req.body["choix-pot"]);
                let couleur = req.body["choix-couleur"];
                await v.addPanier(client, id);
                await v.addPotPanier(client, pot, couleur);
            }
            else if(req.body["categorie"]=='pot'){
                let couleur = req.body["choix-couleur"];
                await v.addPotPanier(client, id, couleur);
            }
            else{
                await v.addPanier(client, id);
            }
            
            res.redirect('/loyalty-garden/shopping');
        }
    });

    server.get("/loyalty-garden/panier", async function(req, res, next){
        if(connecte) {
            let data = {
                panier : await v.panier(client),
                total : await v.prixPanier(client),
                points : await v.pointsClient(client)
            }
            res.render('panier/panier.ejs', data);
        }
        else {
            res.redirect("/loyalty-garden");
        }
    });

    server.post("/loyalty-garden/panier/supprimer", async function(req, res, next){
        if(connecte) {
            let id = req.body.id;
            let categorie = req.body.categorie;
            if(categorie=='pot'){
                let couleur = req.body.couleur;
                await v.supprimerArticlePanier(client, id, couleur);
            }
            else{
                await v.supprimerArticlePanier(client, id, null);
            }
            res.json(true);
        }
        else {
            res.redirect("/loyalty-garden");
        }
    });

    server.post("/loyalty-garden/panier", async function(req, res, next){
        if(connecte) {
            res.json((await v.validerPanier(client)));
        }
        else {
            res.redirect("/loyalty-garden");
        }
    });

    server.listen(PORT, () => {
        console.log("Serveur demarré");
    });

}

run();