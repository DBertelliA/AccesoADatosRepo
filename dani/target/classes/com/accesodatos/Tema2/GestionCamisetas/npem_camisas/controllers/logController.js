const db = require("../db")
const bcrypt = require('bcrypt') 
const {urlEncoder} = require('body-parser')

exports.loginForm = (req, res) =>{ 
    res.render('auth/login')
}

exports.login = (req, res) => {
    const {username, password} = req.body

    let query = "SELECT * FROM User WHERE UserName=?"

    db.query(query,username,(errror,resultado) =>{
        if(errror){
            console.log("Error: " + errror)
            res.send("Alguna de las credenciales no eran correctas/o el usuario no existe")
        }else{
            if(resultado[0]){
                console.log("EL usuario existe")
                //si usuario existe + habilitado y password bien
                if(resultado[0].ACTIVO == 1 && bcrypt.compareSync(password, resultado[0].PassWord)){
                    req.session.user = resultado[0].UserName
                    req.session.tipo = resultado[0].Categoria
                    console.log("pasó la verificacion")
                    res.redirect('/')
                }else{
                    console.log("no lo pasó")
                    console.log(resultado[0].ACTIVO)
                    res.redirect('/auth/login')
                }
            }else{
                console.log("usuario no existe?")
                res.send("Alguna de las credenciales no eran correctas/o el usuario no existe")
            }
        }
    })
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
    req.session.destroy();
    res.redirect('/')
}