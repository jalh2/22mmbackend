const express = require('express')
const router = express.Router()
const { loginUser, logoutUser, getMe, createUser, getUsers, deleteUser } = require('../controllers/userController')
const { protect, superAdmin } = require('../middleware/authMiddleware')

router.post('/login', loginUser)
router.post('/logout', logoutUser)
router.get('/me', protect, getMe)
router.post('/', protect, superAdmin, createUser)
router.get('/', protect, superAdmin, getUsers)
router.delete('/:id', protect, superAdmin, deleteUser)

module.exports = router
