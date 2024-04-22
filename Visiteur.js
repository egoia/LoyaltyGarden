const pg = require('pg');
const bcrypt = require('bcrypt')

function Visiteur () {
    const pool = new pg.Pool({
        user: 'loyalty_garden',
        host: 'localhost',
        database: 'loyalty_garden',
        password: 'loyalty_garden',
        port: 5432
    });

    let v;

    this.connect = async function() {
        v = await pool.connect();
    };

    // Fonction pour hacher un mot de passe
    this.hachage = async function hashPassword(password) {
        const saltRounds = 10;
        const hash = await bcrypt.hash(password, saltRounds);
        return hash;
    }
    
    // Fonction pour vérifier un mot de passe
    this.verifier = async function verifyPassword(password, hash) {
        return await bcrypt.compare(password, hash);
    }

    this.inscription = async function(nom, prenom, mdp, email, naissance) {
        // vérifier si le client a déjà un compte
        const res = await v.query('SELECT email \
                                   FROM inscrits \
                                   WHERE email LIKE $1', [email]);
        if (res.rows.length!=0) {
            // erreur email existe déjà
            return false;
        }
        mdp = await this.hachage(mdp);
        await v.query('INSERT INTO inscrits \
                        (nom, prenom, mdp, email, dateNaiss, points) \
                        VALUES ($1, $2, $3, $4, $5, $6)', 
                        [nom, prenom, mdp, email, naissance, 0]);
        return true;
    }

    this.anniversaire = async function(id) {
        let naissance = await v.query('SELECT datenaiss\
                                       FROM inscrits\
                                       WHERE id=$1', [id]);
        naissance = new Date(naissance.rows[0].datenaiss);
        let aujourdhui = new Date();

        let mois_naissance = naissance.getMonth()+1;
        let mois_aujourdhui = aujourdhui.getMonth()+1;
        let jour_naissance = naissance.getDate();
        let jour_aujourdhui  = aujourdhui.getDate();
        
        return(mois_naissance===mois_aujourdhui
                && jour_naissance===jour_aujourdhui);
    }

    this.connexion = async function(email, mdp) {
        const tab = [];
        const email2 = email.toLowerCase();
        const res = await v.query('SELECT id, mdp \
                                   FROM inscrits \
                                   WHERE email LIKE $1', [email2]);
        if (res.rows.length==0) {
            return false;
        }
        tab[0] = await this.verifier(mdp,res.rows[0].mdp);
        tab[1] = res.rows[0].id;
        return tab;
    }

    this.rechercheMembre = async function(prenom, nom) {
        let acc = [];
        let requete = '';
        let args = [];
        prenom = prenom.trim();
        nom = nom.trim();
        if(nom.length > 0 && prenom.length > 0) {
            const nom2 = nom[0].toUpperCase() + nom.substring(1).toLowerCase();
            const prenom2 = prenom[0].toUpperCase() + prenom.substring(1).toLowerCase();
            requete = 'SELECT * FROM inscrits \
                       WHERE (nom LIKE $1 AND prenom LIKE $2) \
                       OR (nom LIKE $2 AND prenom LIKE $1) \
                       ORDER BY nom';
            args = [nom2+'%', prenom2+'%'];
        }
        else if(prenom.length > 0) {
            const prenom2 = prenom[0].toUpperCase() + prenom.substring(1).toLowerCase();
            requete = 'SELECT * FROM inscrits \
                       WHERE nom LIKE $1 \
                       OR prenom LIKE $1 ORDER BY nom';
            args = [prenom2+'%'];
        }
        else {
            requete = 'SELECT * FROM inscrits ORDER BY nom';
        }

        try {
            const res = await v.query(requete, args);
            for (let p of res.rows) {
                acc.push(p);
            }
            return acc;
        }
        catch (err) {
            console.log("Une erreur est survenue.", err);
            return null;
        }
    }

    /* fonction pour retourner l'id du dernier produit créé
        pour pouvoir renommer son image */
    this.dernier_id = async function() {
        const last_id = await v.query('SELECT MAX(id)+1 AS id_max\
                                       FROM produits');
        return last_id.rows[0].id_max;
    }

    this.ajoutProduit = async function(categorie, nom, prix, image) {
        const res = await v.query('SELECT nom FROM produits \
                                   WHERE nom LIKE $1', [nom]);
        if (res.rows.length!=0) {
            // erreur produit existe déjà
            return false;
        }
        await v.query('INSERT INTO produits \
                       (nom, prix, categorie, photo, achats) \
                       VALUES ($1, $2, $3, $4, $5)', 
                       [nom, prix, categorie, image, 0]);
        return true;
    }

    this.modifPoints = async function(pts, id) {
        const points_avant = await v.query('SELECT points \
                                        FROM inscrits \
                                        WHERE id=$1', [id]);
        let new_points = points_avant.rows[0].points+pts;
        if (new_points < 0) new_points = 0;

        try {
            await v.query('UPDATE inscrits SET points=$1 WHERE id=$2',[new_points, id]);
            return true;
        }
        catch (err) {
            console.log("Une erreur est survenue.", err);
            return false;
        }
    }

    this.rechercheProduit = async function(nom) {
        let acc = [];
        nom = nom.trim();
        try {
            const res = await v.query('SELECT * FROM produits \
                                       WHERE nom LIKE $1', [nom+'%']);
            for (let p of res.rows) {
                acc.push(p);
            }
            return acc;
        }
        catch (err) {
            console.log("Une erreur est survenue.", err);
            return null;
        }
    }

    this.suppProduit = async function(id) {
        try {
            await v.query('DELETE FROM produits WHERE id=$1', [id]);
            return true;
        }
        catch (err) {
            console.log("Une erreur est survenue.", err);
            return false;
        }
    }

    this.suppMembre = async function(id) {
        try {
            await v.query('DELETE FROM inscrits WHERE id=$1', [id]);
            return true;
        }
        catch (err) {
            console.log("Une erreur est survenue.", err);
            return false;
        }
    }

    this.plantes = async function(){
        let res = await v.query('SELECT nom, prix, photo from produits WHERE categorie = \'plante\'');
        return res.rows;
    }

    this.pots = async function(){
        let res = await v.query('SELECT nom, prix, photo from produits WHERE categorie = \'pot\'');
        return res.rows;
    }

    this.bouquets = async function(){
        let res = await v.query('SELECT nom, prix, photo from produits WHERE categorie = \'bouquet\'');
        return res.rows;
    }

    this.populaires = async function(){
        return (await v.query('SELECT nom, prix, photo from produits where NOT categorie=\'pot\' order by achats DESC LIMIT 5')).rows;
    }

}

module.exports = new Visiteur();