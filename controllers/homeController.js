const Home = require('../models/homeModel')
const { uploadToGridFS, deleteFromGridFS } = require('../utils/gridfs')

const getHomeData = async (req, res, next) => {
  try {
    let home = await Home.findOne()
    if (!home) {
      home = await Home.create({})
    }
    res.json(home)
  } catch (error) {
    next(error)
  }
}

const updateHomeData = async (req, res, next) => {
  try {
    let home = await Home.findOne()
    if (!home) {
      home = await Home.create({})
    }

    const { header, hero, snippets, footer } = req.body
    
    if (header) home.header = header
    if (hero) home.hero = hero
    if (snippets) home.snippets = snippets
    if (footer) home.footer = footer
    
    await home.save()
    res.json(home)
  } catch (error) {
    next(error)
  }
}

const addHeroImage = async (req, res, next) => {
  try {
    if (!req.file) {
      throw new Error('No image file provided')
    }
    let home = await Home.findOne()
    if (!home) home = await Home.create({})
    
    if (home.hero.images.length >= 4) {
      res.status(400)
      throw new Error('Max 4 hero images allowed')
    }

    // Upload to GridFS
    const result = await uploadToGridFS(req.file.buffer, req.file.originalname, req.file.mimetype)
    const imageUrl = `/api/images/${result.id}`
    
    home.hero.images.push(imageUrl)
    await home.save()
    res.json(home.hero.images)
  } catch (error) {
    next(error)
  }
}

const deleteHeroImage = async (req, res, next) => {
  try {
    const index = parseInt(req.params.index, 10)
    let home = await Home.findOne()
    if (home && home.hero.images[index]) {
      const imageUrl = home.hero.images[index]
      
      // Check if it's a GridFS image (starts with /api/images/)
      if (imageUrl.startsWith('/api/images/')) {
        const id = imageUrl.split('/').pop()
        await deleteFromGridFS(id)
      }

      home.hero.images.splice(index, 1)
      await home.save()
      res.json(home.hero.images)
    } else {
      res.status(400)
      throw new Error('Invalid image index')
    }
  } catch (error) {
    next(error)
  }
}

const updateSnippetImage = async (req, res, next) => {
  try {
    const { snippetName } = req.params
    if (!req.file) {
      throw new Error('No image file provided')
    }
    let home = await Home.findOne()
    if (!home) home = await Home.create({})
    
    // Check if old image exists and is a GridFS url
    if (home.snippets[snippetName] && home.snippets[snippetName].image) {
      const oldImage = home.snippets[snippetName].image
      if (oldImage.startsWith('/api/images/')) {
        const id = oldImage.split('/').pop()
        await deleteFromGridFS(id)
      }
    }

    const result = await uploadToGridFS(req.file.buffer, req.file.originalname, req.file.mimetype)
    const imageUrl = `/api/images/${result.id}`
    
    if (home.snippets[snippetName]) {
      home.snippets[snippetName].image = imageUrl
      await home.save()
      res.json(home.snippets[snippetName])
    } else {
      // Clean up uploaded image if snippet name is invalid
      await deleteFromGridFS(result.id)
      res.status(400)
      throw new Error('Invalid snippet name')
    }
  } catch (error) {
    next(error)
  }
}

const updateHeaderLogo = async (req, res, next) => {
  console.log('[HomeController] updateHeaderLogo called');
  try {
    if (!req.file) {
      console.error('[HomeController] No file in request');
      throw new Error('No image file provided');
    }
    console.log(`[HomeController] File received: ${req.file.originalname}, size: ${req.file.size}`);

    let home = await Home.findOne()
    if (!home) home = await Home.create({})
    
    // Check if old image exists and is a GridFS url
    if (home.header && home.header.logo) {
      const oldImage = home.header.logo
      if (oldImage.startsWith('/api/images/')) {
        const id = oldImage.split('/').pop()
        console.log(`[HomeController] Deleting old logo: ${id}`);
        await deleteFromGridFS(id)
      }
    }

    console.log('[HomeController] Uploading new logo to GridFS');
    const result = await uploadToGridFS(req.file.buffer, req.file.originalname, req.file.mimetype)
    console.log(`[HomeController] Upload success, ID: ${result.id}`);
    const imageUrl = `/api/images/${result.id}`
    console.log(`[HomeController] Saving logo URL: ${imageUrl}`);
    
    home.header.logo = imageUrl
    await home.save()
    console.log('[HomeController] Home document updated with new logo URL');
    res.json(home.header) // Return updated header object
  } catch (error) {
    console.error('[HomeController] Error in updateHeaderLogo:', error);
    next(error)
  }
}

module.exports = { getHomeData, updateHomeData, addHeroImage, deleteHeroImage, updateSnippetImage, updateHeaderLogo }
