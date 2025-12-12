const express = require("express");
const fs = require("fs");

const app = express();

let setData = [];

const readData = fs.readFileSync("./json/data.json", "utf-8");

if (readData != "") {
  setData = JSON.parse(readData);
}

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index", { setData });
});

app.get("/productData/:id", (req, res) => {
  productId = req.params.id;

  const ProductData = setData[productId];
  res.render("product", { ProductData });
});

app.get("/BackData", (req, res) => {
  res.redirect("/");
});

app.listen("3000");
