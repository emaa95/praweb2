const mysql = require("mysql2");
require("dotenv").config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

connection.connect(function (error) {
    if (error) {
        console.log("Problemas de conexion con mysql");
    } else {
        console.log("La conexion se realizó correctamente.")
    }
})

module.exports = connection;

