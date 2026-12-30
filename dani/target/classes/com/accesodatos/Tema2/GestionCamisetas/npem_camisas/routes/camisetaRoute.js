const express = require('express')
const camisetasController = require('../controllers/camisetaController')
const router = express.Router()

//General
router.get('/list',camisetasController.camisetas)
//Cuiadado ruta ambigua ("/", /:id) -> (la mejor forma e hacerlo es /list/:id y /list)
router.get('/list/:id',camisetasController.camiseta)

//Añadir
router.get('/add',camisetasController.camisetaAddForm)
router.post('/add',camisetasController.camisetasAdd)
//Editar
router.get('/edit/:id',camisetasController.camisetasUpdateForm)
router.post('/edit/:id',camisetasController.camisetasUpdate)

//Eliminar
router.get('/del/:id',camisetasController.camisetasDeleteForm)
router.post('/del/:id',camisetasController.camisetasDelete)



/*

*/

module.exports = router