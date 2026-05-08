// server ko create karne ke liye

const express = require('express');

const app = express();

app.use(express.json()); // ye middleware hume json data ko handle karne me madad karta hai

const notes = []; // ye array me hum apne notes ko store karenge

 /*  POST METHOD /notes     */
  /*  use karte hai data create karne ke liye   */

app.post("/notes", (req, res) => {
    console.log(req.body); // req.body is the place where the data sent by the client is stored
    // it will be undefined if we do not use the express.json() middleware becuase by default express does not know how to handle json data.
    notes.push(req.body); // req.body me jo data aaya hai usko notes array me push kar do
    res.status(201).json({
         message: "Note created successfully" 
        }); // 201 status code means that the resource has been created successfully
});

/* GET METHOD /notes     */
/* use karte hai data read karne ke liye, joh bhe notes hai usko display karna hai */

app.get("/notes",(req,res) => {
    res.status(200).json({
        message: "Notes retrieved successfully",
        notes: notes  // yahan par hum notes array ko response me bhej rahe hai, taki client ko pata chale ki kaun kaun se notes available hai
    }); // 200 means created successfully, notes: notes means that we are sending the notes array as a response to the client
})
module.exports = app;