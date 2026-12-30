const db = require("../db")
const bcrypt = require('bcrypt') 
const {urlEncoder} = require('body-parser')

exports.loginForm = (req, res) =>{ 
    res.render('auth/login')
}

exports.login = (req, res) => {
    res.render('UnderC')
}

exports.registerForm = (req, res) => {
    res.render('auth/register')
}

exports.register = (req, res) => {
    let {username,password,Email,Telefono,Direccion} = req.body

    let hashedPass = bcrypt.hashSync(password,10)
    console.log(hashedPass)

    let query = "INSERT INTO User (`UserName`, `PassWord`, `email`, `Telefono`, `Direccion`, `ACTIVO`, `Categoria`) VALUES (?,?,?,?,?,0,'Cliente');"

    db.query(query,[username,hashedPass,Email,Telefono,Direccion],(error, resultado) => {
        if(error){
            res.send("Error al añadir: " + error)
        }else{
            res.redirect('/auth/login')
        }
    })
}

exports.logOut = (req, res) => {
    res.send("Under construction")
}