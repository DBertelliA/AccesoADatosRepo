const mysql = require('mysql2')
const bcypt = require('bcrypt')

const dotenv = require('dotenv').config({path: './stcak_camisas/.env'})

/**
 * Nos conectmos a la base de datos
 */

const db = mysql.createConnection({
    host: process.env.MYSQL_HOST,
    port: process.env.MYSQL_HOST_PORT,
    user: process.env.MYSQL_ROOT_USER,
    password: process.env.MYSQL_ROOT_PASSWORD,
    database: process.env.MYSQL_DATABASE,

    allowPublicKeyRetrieval: true //Esto es una cosa nueva de las versiones modernas
    //Ahora mysql2 utiuliza un metodo de autenticacion diferente, que obliga a tener un sistema ligeramente distinto al que me está enseñando
    //Para volver un poco al antiguo utilizaremos esta variable en true
})

db.connect(err =>{
    if(err){
        console.error(
            'Error al conectar a MYSQL:' + err),err
            return;
    }
    console.log('Conexion exitosa a MYSQL')
})

module.exports=db