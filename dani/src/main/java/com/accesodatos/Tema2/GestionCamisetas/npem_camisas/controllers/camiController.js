const db = require("../db")
const {urlEncoder} = require('body-parser')

exports.listado = (req, res) => {
    let query = "SELECT * FROM Camisetas WHERE ACTIVO=1 AND Stock>0"
    db.query(query,(error,resultado) => {
        if(error){
            res.render("Imposible leer la base de datos //debug Error pug: " + error)
        }else{
            res.render('productos/list', {camisetas : resultado})
        }
    })

}