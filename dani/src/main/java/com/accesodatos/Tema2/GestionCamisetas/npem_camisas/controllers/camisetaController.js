const db = require('../db')

exports.camisetas = (req,res) => {
    let query = "SELECT * FROM Camisetas"
    
    //Ejecuta el comando sql
    db.query(query, (error,resultado) =>{
        if(error){
            //console.log(error)
            res.send('error', 
                {mensaje : 'No es posible acceder a las camisetas'})
        }else{
            res.render('../views/camiseta/list',{camisetas : resultado})
        }

    }) 
}

exports.camiseta = (req,res) => {
    const {ID} = req.params 
    if(isNaN(ID)){
        res.render(
            'ERROR',{mensaje : "EL parametro no es valido"}
        )
    }

    let query = `SELECT * FROM Camisetas where ID=?`
    
    //Ejecuta el comando sql (db.query(sentencia, parametros, (respuestas(err,resultado) => {})))
    db.query(query, ID,(error,resultado) =>{
        if(error){
            //console.log(error)
            res.send('error', 
                {mensaje : 'No es posible acceder a la camiseta'})
        }else{
            res.render('../views/camiseta/list',{camisetas : resultado})
        }

    }) 
}


