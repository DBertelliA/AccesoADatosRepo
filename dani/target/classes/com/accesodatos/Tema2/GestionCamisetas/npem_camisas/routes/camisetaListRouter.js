const express = require('express')
const router = express.Router()
const controllerCami = require('../controllers/camiController')

//ver lista cami
router.get('/camisetas', controllerCami.listado)

module.exports = router