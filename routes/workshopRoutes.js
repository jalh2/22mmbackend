const express = require('express')
const router = express.Router()
const {
  getHeader, updateHeader, updateHeaderImage,
  getInfo, updateInfo, updateInfoImage,
  getPosts, getPostById, createPost, updatePost, deletePost,
  addPostImage, removePostImage
} = require('../controllers/workshopController')
const { protect, admin } = require('../middleware/authMiddleware')
const { upload, handleUploadError } = require('../utils/imageUpload')

// Header
router.get('/header', getHeader)
router.put('/header', protect, admin, updateHeader)
router.post('/header/image', protect, admin, upload.single('image'), handleUploadError, updateHeaderImage)

// Info
router.get('/info', getInfo)
router.put('/info', protect, admin, updateInfo)
router.post('/info/image', protect, admin, upload.single('image'), handleUploadError, updateInfoImage)

// Posts
router.get('/posts', getPosts)
router.get('/posts/:id', getPostById)
router.post('/posts', protect, admin, createPost)
router.put('/posts/:id', protect, admin, updatePost)
router.delete('/posts/:id', protect, admin, deletePost)
router.post('/posts/:id/image', protect, admin, upload.single('image'), handleUploadError, addPostImage)
router.delete('/posts/:id/image/:index', protect, admin, removePostImage)

module.exports = router
