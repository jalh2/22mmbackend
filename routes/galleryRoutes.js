const express = require('express')
const router = express.Router()
const { getGalleryItems, addGalleryItem, deleteGalleryItem } = require('../controllers/galleryController')
const { protect, admin } = require('../middleware/authMiddleware')
const { upload } = require('../utils/imageUpload')

router.get('/', getGalleryItems)
router.post('/', protect, admin, upload.single('image'), addGalleryItem)
router.delete('/:id', protect, admin, deleteGalleryItem)

module.exports = router
