const pg = require('pg');

function Visiteur () {
    const pool = new pg.pool({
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

    this.inscription = async function(pseudo) {
        // vérifier si le visiteur a déjà un compte
        const res = await v.query('SELECT pseudo FROM inscrits WHERE pseudo LIKE $1', [pseudo]);
        if (res.len!=0) {
            // erreur de pseudo existe déjà
            return false;
        }
    }

    this.connexion = async function() {

    }

}

module.exports = new Visiteur();