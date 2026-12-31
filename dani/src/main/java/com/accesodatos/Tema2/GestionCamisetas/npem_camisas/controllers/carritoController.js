const db = require("../db")
const {urlEncoder} = require('body-parser')

exports.list = (req,res) => {
    res.send("underC")
}

exports.addForm = (req,res) => {
    //res.render('carrito/camiseta/add')
    res.send("UnderC")

    //aqui renderizaré la nueva pagina, para continuado, crear el objeto, pedido, producto y ponerle una cantidad y llamar al metodo add
}

exports.add = (req,res) => {
    const {pedido, productos, cantidad} = req.body
    //Todo: Solo podemos añadir camisetas a pedidos que estén en modo carrito

    const sql = "INSERT INTO LineaDePedido (`Pedido`, `Producto`, `Precio Venta`, `Cantidad`) VALUES (?,?,0,?)"

    res.redirect('/carro')
}

exports.delForm = (req,res) => {
    res.send("UnderC")
}

exports.del = (req,res) => {
    res.send("underC")
}

exports.procesarForm = (req,res) => {
    res.send("underC")
}

exports.procesar = (req,res) => {
    res.send("underC")
}
