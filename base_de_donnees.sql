DROP DATABASE IF EXISTS loyalty_garden; 

CREATE DATABASE loyalty_garden;

\c loyalty_garden

DROP TABLE IF EXISTS inscrits; 
DROP TABLE IF EXISTS produits;

CREATE USER loyalty_garden WITH PASSWORD 'loyalty_garden';

CREATE TYPE categorie AS ENUM ('plante', 'bouquet', 'pot');

CREATE TABLE inscrits (
    id SERIAL PRIMARY KEY,
    mdp VARCHAR(255),
    nom VARCHAR(50),
    prenom VARCHAR(50),
    email VARCHAR(255),
    dateNaiss DATE,
    points INTEGER
);

CREATE TABLE produits (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(255),
    prix INTEGER, 
    categorie categorie,
    photo VARCHAR(255),
    achats INTEGER 
);

CREATE TABLE panier (
    id_client INTEGER REFERENCES inscrits(id),
    id_produit INTEGER REFERENCES produits(id)
)

GRANT ALL PRIVILEGES ON TABLE produits TO loyalty_garden;

GRANT ALL PRIVILEGES ON TABLE inscrits TO loyalty_garden;

INSERT INTO produits (nom,prix,categorie,photo,achats) VALUES ('rosier rose', 1500, 'plante', '/shopping/produits/rosier-rose.jpeg',0);
INSERT INTO produits (nom,prix,categorie,photo,achats) VALUES ('rosier rouge', 1500, 'plante', '/shopping/produits/rosier-rouge.jpeg',0);
INSERT INTO produits (nom,prix,categorie,photo,achats) VALUES ('pot rond', 200, 'pot', '/shopping/produits/pot-rond.jpeg',0);
INSERT INTO produits (nom,prix,categorie,photo,achats) VALUES ('pot carré', 200, 'pot', '/shopping/produits/pot-carre.jpeg',0);
INSERT INTO produits (nom,prix,categorie,photo,achats) VALUES ('bouquet de tulipes', 1900, 'bouquet', '/shopping/produits/bouquet-tulipe.jpg',0);
INSERT INTO produits (nom,prix,categorie,photo,achats) VALUES ('bouquet de jonquilles', 1800, 'bouquet', '/shopping/produits/bouquet-jonquille.jpeg',0);
INSERT INTO produits (nom,prix,categorie,photo,achats) VALUES ('bouquet de roses', 2000, 'bouquet', '/shopping/produits/bouquet-rose.jpeg',0);
INSERT INTO produits (nom,prix,categorie,photo,achats) VALUES ('petit olivier', 2500, 'plante', '/shopping/produits/petit-olivier.jpeg',1);
INSERT INTO produits (nom,prix,categorie,photo,achats) VALUES ('fraisier', 1300, 'plante', '/shopping/produits/fraisier.jpeg',0);