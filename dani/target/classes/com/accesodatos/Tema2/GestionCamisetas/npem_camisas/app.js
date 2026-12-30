//Cargamois los modulos de javaScript
const express = require('express')
const session = require('express-session')
const mysql = require('mysql2')
const bodyParser = require('body-parser')
const path = require('path')

//Cargo mis enrutadires

const camisetasRouter = require('./routes/camisetaRoute')
const logRouter = require('./routes/camisetaLog')

//Cargamos el .env (El mismo de docker)
const dotenv = require('dotenv').config({path: './stcak_camisas/.env'})


//Configuracion :

//Crea el servidor web pero aun no sirve paginas (hay que darle la orden)
const app = express()

//Para que use pug como endgine 
app.set('view engine', 'pug')

//para que carge bodyParser y podamos coger datos de los request
app.use(bodyParser.urlencoded({extends:true}))

//Esto es un middleware, y es una funcion anonima que se ejecuta en mitad de la transicion de un endpoint a otro como peticion 
app.use((req,res,next) => {
    console.log("Esto es un middleware, intercepto la peticion y dejo que pase")
    //console.log(req)
    next()
})

app.use('/admin/camiseta',camisetasRouter)
app.use('/auth',logRouter)

const port = process.env.APP_PORT

//Siempre al final del codigo ser le da la orden de escuhar al puerto indicado y servir la pagina web
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})