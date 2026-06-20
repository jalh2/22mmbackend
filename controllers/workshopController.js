const { WorkshopHeader, WorkshopInfo, WorkshopPost } = require('../models/workshopModel')
const { uploadToGridFS, deleteFromGridFS } = require('../utils/gridfs')

// Header
const getHeader = async (req, res, next) => {
  try {
    let header = await WorkshopHeader.findOne()
    if (!header) header = await WorkshopHeader.create({})
    res.json(header)
  } catch (error) {
    next(error)
  }
}

const updateHeader = async (req, res, next) => {
  try {
    let header = await WorkshopHeader.findOne()
    if (!header) header = await WorkshopHeader.create({})
    const { title, description } = req.body
    if (title) header.title = title
    if (description) header.description = description
    await header.save()
    res.json(header)
  } catch (error) {
    next(error)
  }
}

const updateHeaderImage = async (req, res, next) => {
  try {
    if (!req.file) throw new Error('No image file provided')
    let header = await WorkshopHeader.findOne()
    if (!header) header = await WorkshopHeader.create({})
    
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

// Info
const getInfo = async (req, res, next) => {
  try {
    let info = await WorkshopInfo.findOne()
    if (!info) info = await WorkshopInfo.create({})
    res.json(info)
  } catch (error) {
    next(error)
  }
}

const updateInfo = async (req, res, next) => {
  try {
    let info = await WorkshopInfo.findOne()
    if (!info) info = await WorkshopInfo.create({})
    const { title, content } = req.body
    if (title !== undefined) info.title = title
    if (content !== undefined) info.content = content
    await info.save()
    res.json(info)
  } catch (error) {
    next(error)
  }
}

const updateInfoImage = async (req, res, next) => {
  try {
    if (!req.file) throw new Error('No image file provided')
    let info = await WorkshopInfo.findOne()
    if (!info) info = await WorkshopInfo.create({})
    
    // Check if old image exists and is a GridFS url
    if (info.image && info.image.startsWith('/api/images/')) {
        const id = info.image.split('/').pop()
        await deleteFromGridFS(id)
    }

    const result = await uploadToGridFS(req.file.buffer, req.file.originalname, req.file.mimetype)
    const imageUrl = `/api/images/${result.id}`
    
    info.image = imageUrl
    await info.save()
    res.json(info)
  } catch (error) {
    next(error)
  }
}

// Posts
const getPosts = async (req, res, next) => {
  try {
    const posts = await WorkshopPost.find().sort({ createdAt: -1 })
    res.json(posts)
  } catch (error) {
    next(error)
  }
}

const getPostById = async (req, res, next) => {
  try {
    const post = await WorkshopPost.findById(req.params.id)
    if (post) res.json(post)
    else {
      res.status(404)
      throw new Error('Post not found')
    }
  } catch (error) {
    next(error)
  }
}

const createPost = async (req, res, next) => {
  try {
    const { title, description } = req.body
    const post = await WorkshopPost.create({ title, description, images: [] })
    res.status(201).json(post)
  } catch (error) {
    next(error)
  }
}

const updatePost = async (req, res, next) => {
  try {
    const { title, description } = req.body
    const post = await WorkshopPost.findById(req.params.id)
    if (post) {
      if (title) post.title = title
      if (description !== undefined) post.description = description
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

const deletePost = async (req, res, next) => {
  try {
    const post = await WorkshopPost.findById(req.params.id)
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
    const post = await WorkshopPost.findById(req.params.id)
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
    const post = await WorkshopPost.findById(id)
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
  getHeader, updateHeader, updateHeaderImage,
  getInfo, updateInfo, updateInfoImage,
  getPosts, getPostById, createPost, updatePost, deletePost,
  addPostImage, removePostImage
}
