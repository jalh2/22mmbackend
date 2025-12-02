const GalleryItem = require('../models/galleryModel')
const { uploadToGridFS, deleteFromGridFS } = require('../utils/gridfs')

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
    if ((!req.files || req.files.length === 0) && !req.file) {
      throw new Error('No image files provided')
    }
    
    const files = req.files || [req.file];
    const { caption, category } = req.body
    const createdItems = [];

    for (const file of files) {
        const result = await uploadToGridFS(file.buffer, file.originalname, file.mimetype)
        const imageUrl = `/api/images/${result.id}`
        
        const item = await GalleryItem.create({
          image: imageUrl,
          caption: caption || '',
          category: category || 'General'
        })
        createdItems.push(item)
    }
    
    res.status(201).json(createdItems)
  } catch (error) {
    next(error)
  }
}

const deleteGalleryItem = async (req, res, next) => {
  try {
    const item = await GalleryItem.findById(req.params.id)
    if (item) {
      if (item.image && item.image.startsWith('/api/images/')) {
          const id = item.image.split('/').pop()
          await deleteFromGridFS(id)
      }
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
