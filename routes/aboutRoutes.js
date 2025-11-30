const express = require('express')
const router = express.Router()
const { getAboutData, updateAboutData, updateSectionImage, updateOtherSectionImage } = require('../controllers/aboutController')
const { protect, admin } = require('../middleware/authMiddleware')
const { upload } = require('../utils/imageUpload')

router.get('/', getAboutData)
router.put('/', protect, admin, updateAboutData)
router.post('/image/:sectionName', protect, admin, upload.single('image'), updateSectionImage)
router.post('/other-image/:index', protect, admin, upload.single('image'), updateOtherSectionImage)

module.exports = router
