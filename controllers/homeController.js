const Home = require('../models/homeModel')
const { bufferToBase64 } = require('../utils/imageUpload')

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
    
    const base64Image = bufferToBase64(req.file.buffer, req.file.mimetype)
    
    if (home.hero.images.length >= 4) {
      res.status(400)
      throw new Error('Max 4 hero images allowed')
    }
    
    home.hero.images.push(base64Image)
    await home.save()
    res.json(home.hero.images)
  } catch (error) {
    next(error)
  }
}

const deleteHeroImage = async (req, res, next) => {
  try {
    const { index } = req.params
    let home = await Home.findOne()
    if (home && home.hero.images[index]) {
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
    
    const base64Image = bufferToBase64(req.file.buffer, req.file.mimetype)
    
    if (home.snippets[snippetName]) {
      home.snippets[snippetName].image = base64Image
      await home.save()
      res.json(home.snippets[snippetName])
    } else {
      res.status(400)
      throw new Error('Invalid snippet name')
    }
  } catch (error) {
    next(error)
  }
}

const updateHeaderLogo = async (req, res, next) => {
  try {
    if (!req.file) {
      throw new Error('No image file provided')
    }
    let home = await Home.findOne()
    if (!home) home = await Home.create({})
    
    const base64Image = bufferToBase64(req.file.buffer, req.file.mimetype)
    
    home.header.logo = base64Image
    await home.save()
    res.json(home.header) // Return updated header object
  } catch (error) {
    next(error)
  }
}

module.exports = { getHomeData, updateHomeData, addHeroImage, deleteHeroImage, updateSnippetImage, updateHeaderLogo }
