const express = require("express");
const router = express.Router();
const bd = require("../db");

router.get("/alta", function (req, res, next) {
  res.render("altacontactos");
});

router.post("/alta", function (req, res, next) {
  const registro = {
    nombre: req.body.nombre,
    email: req.body.email,
    mensaje: req.body.mensaje
  };

  bd.query("INSERT INTO contactos SET ?", registro, function (error, resultado) {
    if (error) {
      console.log(error);
      res.render("mensajecontactos", { mensaje: "Error al cargar contacto" });
      return;
    }

    res.render("mensajecontactos", {
      mensaje: "Contacto cargado correctamente"
    });
  });
});

router.get("/listado", function (req, res, next) {
  bd.query("SELECT * FROM contactos ORDER BY fecha DESC", function (error, filas) {
    if (error) {
      console.log("Error en el listado");
      return;
    }

    res.render("listadocontactos", { contactos: filas });
  });
});


module.exports = router;


