const express = require("express");
const bodyParser = require("body-parser");
const app = express();

app.use(bodyParser.urlencoded({ extended: true}));

app.use(express.static(__dirname));

app.post("/submit", (req, res) => {
    const { firstName, lastName, email, password } = req.body;
    
    console.log("Form Submitted:");
    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);
    console.log("Email:", email);
    
    res.send("Form submitted successfully!");
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
