const express = require('express')
const router = express.Router()
const {
  getHeader, updateHeader, updateHeaderImage,
  getInfo, updateInfo, updateInfoImage,
  getPosts, getPostById, createPost, updatePost, deletePost,
  addPostImage, removePostImage,
  getSections, createSection, updateSection, deleteSection, updateSectionImage,
  createSectionPost, updateSectionPost, deleteSectionPost,
  addSectionPostImage, removeSectionPostImage
} = require('../controllers/outreachController')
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

// Sections
router.get('/sections', getSections)
router.post('/sections', protect, admin, createSection)
router.put('/sections/:id', protect, admin, updateSection)
router.delete('/sections/:id', protect, admin, deleteSection)
router.post('/sections/:id/image', protect, admin, upload.single('image'), handleUploadError, updateSectionImage)
router.post('/sections/:id/posts', protect, admin, createSectionPost)
router.put('/sections/:id/posts/:postId', protect, admin, updateSectionPost)
router.delete('/sections/:id/posts/:postId', protect, admin, deleteSectionPost)
router.post('/sections/:id/posts/:postId/image', protect, admin, upload.single('image'), handleUploadError, addSectionPostImage)
router.delete('/sections/:id/posts/:postId/image/:index', protect, admin, removeSectionPostImage)

module.exports = router
