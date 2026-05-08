// server ko create karne ke liye

const express = require('express');

const app = express();

app.use(express.json()); // ye middleware hume json data ko handle karne me madad karta hai

app.post("/notes", (req, res) => {
    console.log(req.body); // req.body is the place where the data sent by the client is stored
    // it will be undefined if we do not use the express.json() middleware becuase by default express does not know how to handle json data
});

module.exports = app;