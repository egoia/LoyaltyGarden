DROP DATABASE IF EXISTS loyalty_garden; 

CREATE DATABASE loyalty_garden;

\c loyalty_garden

DROP TABLE IF EXISTS inscrits; 
DROP TABLE IF EXISTS produits;

CREATE TABLE inscrits (
    id SERIAL PRIMARY KEY,
    identifiant VARCHAR(41),
    mdp VARCHAR(255),
  --  nom VARCHAR(50),
  --  prenom VARCHAR(50),
    dateNaiss DATE,
    points INTEGER
);



CREATE TABLE produits (

);