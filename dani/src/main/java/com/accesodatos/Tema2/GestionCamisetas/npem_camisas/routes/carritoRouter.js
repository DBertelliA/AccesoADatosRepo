const express = require('express')
const router = express.Router()
const controllerCarrito = require('../controllers/carritoController')

//ver lista cami
router.get('',controllerCarrito.list)

//agregar
router.get('/add/camiseta/:id',controllerCarrito.addForm)
router.post('/add/camiseta/:id',controllerCarrito.add)

//Eliminar
router.get('/del/camiseta/:id', controllerCarrito.delForm)
router.post('/del/camiseta/:id', controllerCarrito.del)

//pagar
router.get('/procesar', controllerCarrito.procesarForm)
router.post('/procesar', controllerCarrito.procesar)

module.exports = router