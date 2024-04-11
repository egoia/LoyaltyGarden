const pg = require('pg');
const bcrypt = require('bcrypt')

function Visiteur () {
    const pool = new pg.Pool({
        user: 'melissa',// a recup jsp 
        host: 'localhost',// ouh..
        database: 'loyalty_garden',
        password: 'lala',// hh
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
        // vérifier si le visiteur a déjà un compte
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
        const res = await v.query('SELECT mdp FROM inscrits WHERE email LIKE $1', [email]);
        if (res.rows.length==0) {
            return false;
        }
        return await this.verifier(mdp,res.rows[0].mdp);
    }

}

module.exports = new Visiteur();