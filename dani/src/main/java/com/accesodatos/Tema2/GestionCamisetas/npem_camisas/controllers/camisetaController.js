const db = require('../db')
const {urlEncoder} = require('body-parser')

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
    const {id} = req.params //obtienes parametros de la barra del buscador
    if(isNaN(id)){
        res.render(
            'ERROR',{mensaje : "EL parametro de la unica camiseta no es valido" }
        )
    }

    let query = `SELECT * FROM Camisetas where ID=?`
    
    //Ejecuta el comando sql (db.query(sentencia, parametros, (respuestas(err,resultado) => {})))
    db.query(query, id,(error,resultado) =>{
        if(error){
            //console.log(error)
            res.send('error', 
                {mensaje : 'Camiseta getOne no es posible acceder a la camiseta'})
        }else{
            res.render('camiseta/list',{camisetas : resultado})
        }

    }) 
}

exports.camisetaAddForm = (req, res) => {
    //primero cargaremos la vista  sin ningun problema
    res.render('camiseta/add')
    //Luego habrá un boton en ese pug, que lanzará el metodo de agregar
}

exports.camisetasAdd = (req, res) =>{
    let {Talla,Sexo,Color,Marca,Stock,Categoria,Precio,ACTIVO} = req.body //recupera informacion del cuerpo del html o pug que se le pase 
    if(ACTIVO == 'on'){
        ACTIVO = 1
    }else{
        ACTIVO = 0
    }
    
    let query = "INSERT INTO Camisetas (Talla, Sexo, Color, Marca, Stock, Categoria, Precio, ACTIVO) VALUES (?, ?, ?, ?, ?, ?, ?, ?);"

    db.query(query,[Talla,Sexo,Color,Marca,Stock,Categoria,Precio,ACTIVO], (error, resultado) => {
        if(error){
            res.send("Se ha producido un error: " + error + ": " + query)    
        }else{
             res.redirect('/admin/camiseta/list')
        }
    } )
}

exports.camisetasUpdateForm = (req, res) => {
   const {id} = req.params //obtienes parametros de la barra del buscador
    if(isNaN(id)){
        res.render(
            'ERROR',{mensaje : "EL parametro de la unica camiseta no es valido" }
        )
    }

    let query = `SELECT * FROM Camisetas where ID=?`
    
    //Ejecuta el comando sql (db.query(sentencia, parametros, (respuestas(err,resultado) => {})))
    db.query(query, id,(error,resultado) =>{
        if(error){
            //console.log(error)
            res.send('error', 
                {mensaje : 'Camiseta getOne no es posible acceder a la camiseta'})
        }else{
            let dato = resultado[0] //esto es necesasrio
            console.log(dato)
            res.render('camiseta/edit',{dato})
        }

    }) 
}

exports.camisetasUpdate = (req, res) => {
    const {id} = req.params
    let {Talla,Sexo,Color,Marca,Stock,Categoria,Precio,ACTIVO} = req.body
    if(isNaN(id)){
        res.send("Error en el parametro del navegador")
        return
    }

    if(ACTIVO=='on'){
        ACTIVO=1
    }else{
        ACTIVO=0
    }

    let query = "UPDATE Camisetas SET Talla=?, Sexo=?, Color=?, Marca=?, Stock=? ,Categoria=?, Precio=?, ACTIVO=? WHERE ID=?"

    db.query(query,[Talla,Sexo,Color,Marca,Stock,Categoria,Precio,ACTIVO,id],(error,resultado) =>{
        if(error){
            res.send("Error en la sentencia: " + error)
        }else{
            res.redirect('/admin/camiseta/list')
        }
    })
}


exports.camisetasDeleteForm = (req, res) => {
    const {id} = req.params //obtienes parametros de la barra del buscador
    if(isNaN(id)){
        res.render(
            'ERROR',{mensaje : "EL parametro de la unica camiseta no es valido" }
        )
    }

    let query = `SELECT * FROM Camisetas where ID=?`
    
    //Ejecuta el comando sql (db.query(sentencia, parametros, (respuestas(err,resultado) => {})))
    db.query(query, id,(error,resultado) =>{
        if(error){
            //console.log(error)
            res.send('error', 
                {mensaje : 'Camiseta getOne no es posible acceder a la camiseta'})
        }else{
            let dato = resultado[0] //esto es necesasrio
            console.log(dato)
            res.render('camiseta/del',{dato})
        }
    }) 
} 


exports.camisetasDelete = (req, res) => {
    const {id} = req.params
    if(isNaN(id)){
        res.send("Error en el parametro del navegador")
        return
    }

    let query = "DELETE FROM Camisetas WHERE ID=?"

    db.query(query,id,(error,resultado) =>{
        if(error){
            res.send("Error en la sentencia: " + error)
        }else{
            res.redirect('/admin/camiseta/list')
        }
    })
}
