//Cargamois los modulos de javaScript
//entutador
const express = require('express')
//gestor de sesiones
const session = require('express-session')
const mysql = require('mysql2')
const bodyParser = require('body-parser')
const path = require('path')

//Cargo mis enrutadires

const camisetasRouter = require('./routes/camisetaRoute')
const logRouter = require('./routes/camisetaLog')
const carroRouter = require('./routes/carritoRouter')
const camiRouter = require('./routes/camisetaListRouter')


//Cargamos el .env (El mismo de docker)
const dotenv = require('dotenv').config({path: './stcak_camisas/.env'})


//Configuracion :

//Crea el servidor web pero aun no sirve paginas (hay que darle la orden)
const app = express()

//Para que use pug como endgine 
app.set('view engine', 'pug')

//para que carge bodyParser y podamos coger datos de los request
app.use(bodyParser.urlencoded({extends:true}))

//habilitamos sesiones
app.use(session({
  secret: process.env.SESION_SECRET,
  resave: true,
  saveUninitialized: false}))

//Esto es un middleware, y es una funcion anonima que se ejecuta en mitad de la transicion de un endpoint a otro como peticion 
//Middleware para capturar rutas
app.use((req,res,next) => { //no se pueden tener dos nexts ejecuatdos
//Tampoco puede haber un redirect seguido de un next
  res.locals.user = req.session.user  
  if(req.path.startsWith('/auth')){
      console.log("AUTH")
      next()
    }else{
      if(req.path.startsWith('/admin')){
        console.log("Estas entrando en una ruta protegida")
        if(req.session.user){
          if(req.session.tipo == 'Operario'){
              console.log("Bien")
              next()
          }else{
            res.send("Pagina para el cliente")
          }
        }else{
        res.redirect('/auth/login')
        }
      }else{
        console.log("Ruta no protegida")
        next()
      } 
    }   
})

app.use('/admin/camiseta',camisetasRouter)
app.use('/auth',logRouter)
app.use('/carrito', carroRouter)
app.use('/producto', camiRouter)


app.get('/',(req, res) => {
  res.render('index')
})


const port = process.env.APP_PORT

//Siempre al final del codigo ser le da la orden de escuhar al puerto indicado y servir la pagina web
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})