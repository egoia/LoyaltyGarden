const pg = require('pg');

function Visiteur () {
    const pool = new pg.Pool({
        user: 'egoia',// a recup jsp 
        host: 'localhost',// ouh..
        database: 'loyalty_garden',
        password: 'postgres',// hh
        port: 5432
    });

    let v;

    this.connect = async function() {
        v = await pool.connect();
    };

    this.inscription = async function(pseudo, mdp, naissance) {
        // vérifier si le visiteur a déjà un compte
        const res = await v.query('SELECT pseudo FROM inscrits WHERE pseudo LIKE $1', [pseudo]);
        if (res.len!=0) {
            // erreur de pseudo existe déjà
            return false;
        }
        await v.query('INSERT INTO inscrits (identifiant, mdp, dateNaiss) VALUES ($1, $2, $3)', [pseudo, mdp, naissance]);
        return true;
    }

    this.connexion = async function(pseudo, mdp) {
        const res = await v.query('SELECT mdp FROM inscrits WHERE pseudo LIKE $1', [pseudo]);
        return (mdp==res.rows[0]);
    }

}

module.exports = new Visiteur();