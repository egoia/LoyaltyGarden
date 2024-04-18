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
        const res = await v.query('SELECT email FROM inscrits WHERE email LIKE $1', [email]);
        if (res.rows.length!=0) {
            // erreur email existe déjà
            return false;
        }
        mdp = await this.hachage(mdp);
        await v.query('INSERT INTO inscrits (nom, prenom, mdp, email, dateNaiss, points) VALUES ($1, $2, $3, $4, $5, $6)', [nom, prenom, mdp, email, naissance, 0]);
        return true;
    }

    this.connexion = async function(email, mdp) {
        const tab = [];
        const email2 = email.toLowerCase();
        const res = await v.query('SELECT id, mdp FROM inscrits WHERE email LIKE $1', [email2]);
        if (res.rows.length==0) {
            return false;
        }
        tab[0] = await this.verifier(mdp,res.rows[0].mdp);
        tab[1] = res.rows[0].id;
        return tab;
    }

    this.recherche = async function(prenom, nom) {
        let acc = [];
        let requete = '';
        let args = [];
        if(nom.length > 0 && prenom.length > 0) {
            const nom2 = nom[0].toUpperCase() + nom.substring(1).toLowerCase();
            const prenom2 = prenom[0].toUpperCase() + prenom.substring(1).toLowerCase();
            requete = 'SELECT nom, prenom FROM inscrits WHERE (nom LIKE $1 AND prenom LIKE $2) OR (nom LIKE $2 AND prenom LIKE $1) ORDER BY nom';
            args = [nom2+'%', prenom2+'%'];
        }
        else if(prenom.length > 0) {
            const prenom2 = prenom[0].toUpperCase() + prenom.substring(1).toLowerCase();
            requete = 'SELECT nom, prenom FROM inscrits WHERE nom LIKE $1 OR prenom LIKE $1 ORDER BY nom';
            args = [prenom2+'%'];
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

    this.panier = async function(client){
        let res = await v.query('SELECT nom, prix, photo from produits WHERE id in (SELECT id_produit FROM panier WHERE id_client=$1');
        return res.rows;
    }

}

module.exports = new Visiteur();