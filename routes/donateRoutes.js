const express = require('express')
const router = express.Router()
const { getDonateData, updateDonateData, updateDonateImage } = require('../controllers/donateController')
const { protect, admin } = require('../middleware/authMiddleware')
const { upload } = require('../utils/imageUpload')

router.get('/', getDonateData)
router.put('/', protect, admin, updateDonateData)
router.post('/image', protect, admin, upload.single('image'), updateDonateImage)

module.exports = router
