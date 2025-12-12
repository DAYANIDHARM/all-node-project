const express = require("express");
const app = express();
const sql = require("mysql");
const connection = sql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "test2",
});

connection.connect((error) => {
  if (error) throw error;
  console.log("connected success");
});

app.get("/", (req, res) => {
  var qry = `SELECT * FROM studdetail`;

  connection.query(qry, (error, data) => {
    if (error) throw error;
    console.log(data);
    res.render("test.ejs", { data, editData: null });
  });
});

app.get("/createData", (req, res) => {
  const {
    id,
    firstname,
    secondname,
    lastname,
    rollno,
    phoneno,
    bod,
    hobby,
    description,
  } = req.query;

  var qry = "";

  if (id != "") {
    qry = `UPDATE studdetail SET firstname='${firstname}' , secondname='${secondname}' , lastname='${lastname}' , rollno='${rollno}' , phoneno='${phoneno}' , bod='${bod}' , hobby='${hobby}' , description='${description}' WHERE id=${id}`;
  } else {
    qry = `INSERT INTO studdetail (firstname , secondname , lastname , rollno , phoneno , bod , hobby , description) VALUES ('${firstname}','${secondname}','${lastname}','${rollno}','${phoneno}','${bod}','${hobby}','${description}')`;
  }
  connection.query(qry, (error) => {
    if (error) throw error;
    console.log("success");
  });

  res.redirect("/");
});

app.get("/deletedata/:id", (req, res) => {
  var deleteId = req.params.id;
  var qry = `DELETE FROM studdetail WHERE id=${deleteId}`;

  connection.query(qry, (error) => {
    if (error) throw error;
    res.redirect("/");
  });
});

app.get("/editData/:id", (req, res) => {
  const editId = req.params.id;

  var qry = `SELECT * FROM studdetail WHERE id=${editId}`;

  var qry1 = `SELECT * FROM studdetail`;

  connection.query(qry, (error, editData) => {
    connection.query(qry1, (error, data) => {
      if (error) throw error;
      // console.log(editData);
      res.render("test.ejs", { editData: editData[0], data });
    });
  });
});

app.listen("3000");
