const express = require('express')
const router = express.Router()
const {
  getHeader, updateHeader, updateHeaderImage,
  getMembers, getMemberById, createMember, updateMember, deleteMember,
  updateMemberImage
} = require('../controllers/teamController')
const { protect, admin } = require('../middleware/authMiddleware')
const { upload } = require('../utils/imageUpload')

// Header
router.get('/header', getHeader)
router.put('/header', protect, admin, updateHeader)
router.post('/header/image', protect, admin, upload.single('image'), updateHeaderImage)

// Members
router.get('/members', getMembers)
router.get('/members/:id', getMemberById)
router.post('/members', protect, admin, createMember)
router.put('/members/:id', protect, admin, updateMember)
router.delete('/members/:id', protect, admin, deleteMember)
router.post('/members/:id/image', protect, admin, upload.single('image'), updateMemberImage)

module.exports = router
