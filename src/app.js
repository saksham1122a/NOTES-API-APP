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

/* DELETE METHOD /notes/:index     */
/* use karte hai data delete karne ke liye, joh bhe note delete karna hai uska index dena hoga url me */

app.delete("/notes/:index", (req,res) => {  // /notes is static part of the url, :index is a dynamic part of the url, jahan par hum index denge ki kaun sa note delete karna hai
    const index = req.params.index; // req.params is the place where the dynamic part of the url is stored, in this case it will be index

    delete notes[index]; // delete keyword is used to delete the element at the specified index from the notes array

    res.status(200).json({
        message: "Note deleted successfully"
    })

})

/* PATCH METHOD /notes/:index     */
app.patch("/notes/:index", (req,res) =>{
     const index = req.params.index; // index joh bhe humara req.params me aayega usko index variable me store kar lo

     const description = req.body.description; // description joh bhe humara req.body me aayega usko description variable me store kar lo

     notes[index].description = description; // notes array ke index par jo bhi note hai uski description ko update kar do

     res.status(200).json({
        message: "Note updated successfully"
     })
})

module.exports = app;