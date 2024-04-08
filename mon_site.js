const v = require('./Visiteur');

async function run() {

    await v.connect();

    const express = require("express");
    const server = new express();
    server.use(express.urlencoded({extended:true}));
    server.use(express.static('public'));
    const PORT = 8080;

}

run();