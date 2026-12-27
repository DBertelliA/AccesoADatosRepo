const express = require('express')
const session = require('express-session')
const mysql = require('mysql2')
const bodyParser = require('body-parser')
const path = require('path')
const app = express()
const dotenv = require('dotenv').config({path: '/stcak_camisas/.env'})

//Configuracion :

//Para que use pug como endgine 
app.set('view engine', 'pug')

//para que carge bodyParser y podamos coger datos de los request
app.use(bodyParser.urlencoded({extends:true}))

const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/diablo',(req, res)=>{
    res.render('hola')
})

    app.get('/login',(req, res) =>{
        res.render('login')
    })

    app.post('/login',(req, res) =>{
        const {username, password} = req.body

        res.send(`Has iniciado sesion con: ${username}, ${password}`)

    })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})