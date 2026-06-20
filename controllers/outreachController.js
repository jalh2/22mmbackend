const { OutreachHeader, OutreachInfo, OutreachPost, OutreachSection } = require('../models/outreachModel')
const { uploadToGridFS, deleteFromGridFS } = require('../utils/gridfs')

// Header
const getHeader = async (req, res, next) => {
  try {
    let header = await OutreachHeader.findOne()
    if (!header) header = await OutreachHeader.create({})
    res.json(header)
  } catch (error) {
    next(error)
  }
}

const updateHeader = async (req, res, next) => {
  try {
    let header = await OutreachHeader.findOne()
    if (!header) header = await OutreachHeader.create({})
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
    let header = await OutreachHeader.findOne()
    if (!header) header = await OutreachHeader.create({})
    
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
    let info = await OutreachInfo.findOne()
    if (!info) info = await OutreachInfo.create({})
    res.json(info)
  } catch (error) {
    next(error)
  }
}

const updateInfo = async (req, res, next) => {
  try {
    let info = await OutreachInfo.findOne()
    if (!info) info = await OutreachInfo.create({})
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
    let info = await OutreachInfo.findOne()
    if (!info) info = await OutreachInfo.create({})
    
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
    const posts = await OutreachPost.find().sort({ createdAt: -1 })
    res.json(posts)
  } catch (error) {
    next(error)
  }
}

const getPostById = async (req, res, next) => {
  try {
    const post = await OutreachPost.findById(req.params.id)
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
    const post = await OutreachPost.create({ title, description, images: [] })
    res.status(201).json(post)
  } catch (error) {
    next(error)
  }
}

const updatePost = async (req, res, next) => {
  try {
    const { title, description } = req.body
    const post = await OutreachPost.findById(req.params.id)
    if (post) {
      if (title !== undefined) post.title = title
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
    const post = await OutreachPost.findById(req.params.id)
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
    const post = await OutreachPost.findById(req.params.id)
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
    const post = await OutreachPost.findById(id)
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

// Sections
const getSections = async (req, res, next) => {
  try {
    const sections = await OutreachSection.find().sort({ order: 1 })
    res.json(sections)
  } catch (error) { next(error) }
}

const createSection = async (req, res, next) => {
  try {
    const { title, description } = req.body
    const count = await OutreachSection.countDocuments()
    const section = await OutreachSection.create({ title: title || '', description: description || '', posts: [], order: count })
    res.status(201).json(section)
  } catch (error) { next(error) }
}

const updateSection = async (req, res, next) => {
  try {
    const section = await OutreachSection.findById(req.params.id)
    if (!section) { res.status(404); throw new Error('Section not found') }
    const { title, description } = req.body
    if (title !== undefined) section.title = title
    if (description !== undefined) section.description = description
    await section.save()
    res.json(section)
  } catch (error) { next(error) }
}

const deleteSection = async (req, res, next) => {
  try {
    const section = await OutreachSection.findById(req.params.id)
    if (!section) { res.status(404); throw new Error('Section not found') }
    // Delete all section post images from GridFS
    for (const post of section.posts) {
      for (const img of post.images || []) {
        if (img.startsWith('/api/images/')) await deleteFromGridFS(img.split('/').pop())
      }
    }
    if (section.image && section.image.startsWith('/api/images/')) {
      await deleteFromGridFS(section.image.split('/').pop())
    }
    await section.deleteOne()
    res.json({ message: 'Section removed' })
  } catch (error) { next(error) }
}

const updateSectionImage = async (req, res, next) => {
  try {
    if (!req.file) throw new Error('No image file provided')
    const section = await OutreachSection.findById(req.params.id)
    if (!section) { res.status(404); throw new Error('Section not found') }
    if (section.image && section.image.startsWith('/api/images/')) {
      await deleteFromGridFS(section.image.split('/').pop())
    }
    const result = await uploadToGridFS(req.file.buffer, req.file.originalname, req.file.mimetype)
    section.image = `/api/images/${result.id}`
    await section.save()
    res.json(section)
  } catch (error) { next(error) }
}

const createSectionPost = async (req, res, next) => {
  try {
    const section = await OutreachSection.findById(req.params.id)
    if (!section) { res.status(404); throw new Error('Section not found') }
    const { title, description } = req.body
    section.posts.push({ title: title || '', description: description || '', images: [] })
    await section.save()
    res.status(201).json(section)
  } catch (error) { next(error) }
}

const updateSectionPost = async (req, res, next) => {
  try {
    const section = await OutreachSection.findById(req.params.id)
    if (!section) { res.status(404); throw new Error('Section not found') }
    const post = section.posts.id(req.params.postId)
    if (!post) { res.status(404); throw new Error('Post not found') }
    const { title, description } = req.body
    if (title !== undefined) post.title = title
    if (description !== undefined) post.description = description
    await section.save()
    res.json(section)
  } catch (error) { next(error) }
}

const deleteSectionPost = async (req, res, next) => {
  try {
    const section = await OutreachSection.findById(req.params.id)
    if (!section) { res.status(404); throw new Error('Section not found') }
    const post = section.posts.id(req.params.postId)
    if (!post) { res.status(404); throw new Error('Post not found') }
    for (const img of post.images || []) {
      if (img.startsWith('/api/images/')) await deleteFromGridFS(img.split('/').pop())
    }
    post.deleteOne()
    await section.save()
    res.json(section)
  } catch (error) { next(error) }
}

const addSectionPostImage = async (req, res, next) => {
  try {
    if (!req.file) throw new Error('No image file provided')
    const section = await OutreachSection.findById(req.params.id)
    if (!section) { res.status(404); throw new Error('Section not found') }
    const post = section.posts.id(req.params.postId)
    if (!post) { res.status(404); throw new Error('Post not found') }
    const result = await uploadToGridFS(req.file.buffer, req.file.originalname, req.file.mimetype)
    post.images.push(`/api/images/${result.id}`)
    await section.save()
    res.json(section)
  } catch (error) { next(error) }
}

const removeSectionPostImage = async (req, res, next) => {
  try {
    const section = await OutreachSection.findById(req.params.id)
    if (!section) { res.status(404); throw new Error('Section not found') }
    const post = section.posts.id(req.params.postId)
    if (!post) { res.status(404); throw new Error('Post not found') }
    const imageUrl = post.images[req.params.index]
    if (!imageUrl) { res.status(404); throw new Error('Image not found') }
    if (imageUrl.startsWith('/api/images/')) await deleteFromGridFS(imageUrl.split('/').pop())
    post.images.splice(req.params.index, 1)
    await section.save()
    res.json(section)
  } catch (error) { next(error) }
}

module.exports = {
  getHeader, updateHeader, updateHeaderImage,
  getInfo, updateInfo, updateInfoImage,
  getPosts, getPostById, createPost, updatePost, deletePost,
  addPostImage, removePostImage,
  getSections, createSection, updateSection, deleteSection, updateSectionImage,
  createSectionPost, updateSectionPost, deleteSectionPost,
  addSectionPostImage, removeSectionPostImage
}
