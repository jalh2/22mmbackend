const multer = require('multer')

const storage = multer.memoryStorage()

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image')) {
    cb(null, true)
  } else {
    cb(new Error('Not an image! Please upload an image.'), false)
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 1024 * 1024 * 5 } // 5MB limit
})

const handleUploadError = (err, req, res, next) => {
  if (err && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ message: 'Image is too large. Maximum file size is 5MB.' })
  }
  if (err && err.message === 'Not an image! Please upload an image.') {
    return res.status(400).json({ message: err.message })
  }
  next(err)
}

module.exports = { upload, handleUploadError }
