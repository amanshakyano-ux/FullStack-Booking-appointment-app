const express = require('express')
const router= express.Router()

const controller = require('../controller/usersController')

router.post('/',controller.addUser)
router.get('/',controller.getUsers)
router.delete('/:id',controller.deleteUser)
router.put('/:id',controller.updateUser)

module.exports = router;