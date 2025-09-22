const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

//Since we are using ejs, change res.send to res.render
app.get("/", (req, res) => {
  res.render("index"); // looks for views/index.ejs
});

//Yes to make a route dynamic we use : , so now it becomes a varible
app.get("/profile/:username", (req, res) => {
  res.send("Hello My name is " + req.params.username); //--> so no we access using req.params
});
//Now in the browser url in place of url u can put walt/hank/gus..anything , it will work

//Lets make another one
app.get("/author/:username/:age/:food", (req, res) => {
  res.send(
    `Hello My name is ${req.params.username} I am ${req.params.age} yrs old and I love to eat ${req.params.food}`
  );
});

app.listen(3000, () => {
  console.log("It's running");
});
