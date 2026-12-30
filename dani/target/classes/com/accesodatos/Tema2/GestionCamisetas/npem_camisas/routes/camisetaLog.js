const express = require('express')
const logController = require('../controllers/logController')
const router = express.Router()


router.get('/login', logController.loginForm)
//router.post('/login', logController.login)

router.get('/logout', logController.logOut)

router.get('/register', logController.registerForm)
router.post('/register', logController.register)





module.exports = router

