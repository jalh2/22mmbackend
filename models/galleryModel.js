const mongoose = require('mongoose')

const galleryItemSchema = mongoose.Schema({
  caption: { type: String, default: '' },
  category: { type: String, default: 'General' },
  image: { type: String, required: true }
}, { timestamps: true })

module.exports = mongoose.model('GalleryItem', galleryItemSchema)
