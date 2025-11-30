const GalleryItem = require('../models/galleryModel')
const { bufferToBase64 } = require('../utils/imageUpload')

const getGalleryItems = async (req, res, next) => {
  try {
    const items = await GalleryItem.find().sort({ createdAt: -1 })
    res.json(items)
  } catch (error) {
    next(error)
  }
}

const addGalleryItem = async (req, res, next) => {
  try {
    if (!req.file) throw new Error('No image file provided')
    
    const base64Image = bufferToBase64(req.file.buffer, req.file.mimetype)
    const { caption, category } = req.body
    
    const item = await GalleryItem.create({
      image: base64Image,
      caption: caption || '',
      category: category || 'General'
    })
    
    res.status(201).json(item)
  } catch (error) {
    next(error)
  }
}

const deleteGalleryItem = async (req, res, next) => {
  try {
    const item = await GalleryItem.findById(req.params.id)
    if (item) {
      await item.deleteOne()
      res.json({ message: 'Item removed' })
    } else {
      res.status(404)
      throw new Error('Item not found')
    }
  } catch (error) {
    next(error)
  }
}

module.exports = { getGalleryItems, addGalleryItem, deleteGalleryItem }
