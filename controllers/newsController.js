const { NewsHeader, NewsPost } = require('../models/newsModel')
const { uploadToGridFS, deleteFromGridFS } = require('../utils/gridfs')

// Header Controllers
const getNewsHeader = async (req, res, next) => {
  try {
    let header = await NewsHeader.findOne()
    if (!header) header = await NewsHeader.create({})
    res.json(header)
  } catch (error) {
    next(error)
  }
}

const updateNewsHeader = async (req, res, next) => {
  try {
    let header = await NewsHeader.findOne()
    if (!header) header = await NewsHeader.create({})
    
    const { title, description } = req.body
    if (title) header.title = title
    if (description) header.description = description
    
    await header.save()
    res.json(header)
  } catch (error) {
    next(error)
  }
}

const updateNewsHeaderImage = async (req, res, next) => {
  try {
    if (!req.file) throw new Error('No image file provided')
    let header = await NewsHeader.findOne()
    if (!header) header = await NewsHeader.create({})
    
    // Check if old image exists and is a GridFS url
    if (header.image && header.image.startsWith('/api/images/')) {
        const id = header.image.split('/').pop()
        await deleteFromGridFS(id)
    }

    const result = await uploadToGridFS(req.file.buffer, req.file.originalname, req.file.mimetype)
    const imageUrl = `/api/images/${result.id}`
    
    header.image = imageUrl
    await header.save()
    res.json(header)
  } catch (error) {
    next(error)
  }
}

// Post Controllers
const getNewsPosts = async (req, res, next) => {
  try {
    const posts = await NewsPost.find().sort({ createdAt: -1 })
    res.json(posts)
  } catch (error) {
    next(error)
  }
}

const getNewsPostById = async (req, res, next) => {
  try {
    const post = await NewsPost.findById(req.params.id)
    if (post) res.json(post)
    else {
      res.status(404)
      throw new Error('Post not found')
    }
  } catch (error) {
    next(error)
  }
}

const createNewsPost = async (req, res, next) => {
  try {
    const { title, description } = req.body
    const post = await NewsPost.create({ title, description, images: [] })
    res.status(201).json(post)
  } catch (error) {
    next(error)
  }
}

const updateNewsPost = async (req, res, next) => {
  try {
    const { title, description } = req.body
    const post = await NewsPost.findById(req.params.id)
    
    if (post) {
      if (title) post.title = title
      if (description) post.description = description
      await post.save()
      res.json(post)
    } else {
      res.status(404)
      throw new Error('Post not found')
    }
  } catch (error) {
    next(error)
  }
}

const deleteNewsPost = async (req, res, next) => {
  try {
    const post = await NewsPost.findById(req.params.id)
    if (post) {
      if (post.images && post.images.length > 0) {
          for (const img of post.images) {
              if (img.startsWith('/api/images/')) {
                  const id = img.split('/').pop()
                  await deleteFromGridFS(id)
              }
          }
      }
      await post.deleteOne()
      res.json({ message: 'Post removed' })
    } else {
      res.status(404)
      throw new Error('Post not found')
    }
  } catch (error) {
    next(error)
  }
}

const addPostImage = async (req, res, next) => {
  try {
    if (!req.file) throw new Error('No image file provided')
    const post = await NewsPost.findById(req.params.id)
    
    if (post) {
      const result = await uploadToGridFS(req.file.buffer, req.file.originalname, req.file.mimetype)
      const imageUrl = `/api/images/${result.id}`
      post.images.push(imageUrl)
      await post.save()
      res.json(post)
    } else {
      res.status(404)
      throw new Error('Post not found')
    }
  } catch (error) {
    next(error)
  }
}

const removePostImage = async (req, res, next) => {
  try {
    const { id, index } = req.params
    const post = await NewsPost.findById(id)
    
    if (post && post.images[index]) {
      const imageUrl = post.images[index]
      if (imageUrl.startsWith('/api/images/')) {
          const imageId = imageUrl.split('/').pop()
          await deleteFromGridFS(imageId)
      }
      post.images.splice(index, 1)
      await post.save()
      res.json(post)
    } else {
      res.status(404)
      throw new Error('Post or Image not found')
    }
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getNewsHeader, updateNewsHeader, updateNewsHeaderImage,
  getNewsPosts, getNewsPostById, createNewsPost, updateNewsPost, deleteNewsPost,
  addPostImage, removePostImage
}
