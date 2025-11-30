const express = require('express')
const router = express.Router()
const { getContactData, updateContactData, updateContactImage } = require('../controllers/contactController')
const { protect, admin } = require('../middleware/authMiddleware')
const { upload } = require('../utils/imageUpload')

router.get('/', getContactData)
router.put('/', protect, admin, updateContactData)
router.post('/image', protect, admin, upload.single('image'), updateContactImage)

module.exports = router
