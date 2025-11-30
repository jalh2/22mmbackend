const express = require('express')
const router = express.Router()
const { getHomeData, updateHomeData, addHeroImage, deleteHeroImage, updateSnippetImage, updateHeaderLogo } = require('../controllers/homeController')
const { protect, admin } = require('../middleware/authMiddleware')
const { upload } = require('../utils/imageUpload')

router.get('/', getHomeData)
router.put('/', protect, admin, updateHomeData)
router.post('/hero-image', protect, admin, upload.single('image'), addHeroImage)
router.delete('/hero-image/:index', protect, admin, deleteHeroImage)
router.post('/snippet-image/:snippetName', protect, admin, upload.single('image'), updateSnippetImage)
router.post('/header/logo', protect, admin, upload.single('image'), updateHeaderLogo)

module.exports = router
