const express = require('express')
const router = express.Router()
const {
  getNewsHeader, updateNewsHeader, updateNewsHeaderImage,
  getNewsPosts, getNewsPostById, createNewsPost, updateNewsPost, deleteNewsPost,
  addPostImage, removePostImage
} = require('../controllers/newsController')
const { protect, admin } = require('../middleware/authMiddleware')
const { upload } = require('../utils/imageUpload')

// Header Routes
router.get('/header', getNewsHeader)
router.put('/header', protect, admin, updateNewsHeader)
router.post('/header/image', protect, admin, upload.single('image'), updateNewsHeaderImage)

// Post Routes
router.get('/posts', getNewsPosts)
router.get('/posts/:id', getNewsPostById)
router.post('/posts', protect, admin, createNewsPost)
router.put('/posts/:id', protect, admin, updateNewsPost)
router.delete('/posts/:id', protect, admin, deleteNewsPost)
router.post('/posts/:id/image', protect, admin, upload.single('image'), addPostImage)
router.delete('/posts/:id/image/:index', protect, admin, removePostImage)

module.exports = router
