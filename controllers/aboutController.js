const About = require('../models/aboutModel')
const { uploadToGridFS, deleteFromGridFS } = require('../utils/gridfs')

const getAboutData = async (req, res, next) => {
  try {
    let about = await About.findOne()
    if (!about) about = await About.create({})
    res.json(about)
  } catch (error) {
    next(error)
  }
}

const updateAboutData = async (req, res, next) => {
  try {
    let about = await About.findOne()
    if (!about) about = await About.create({})
    
    const { bio, mission, vision, goals, otherSections } = req.body
    
    if (bio) about.bio = bio
    if (mission) about.mission = mission
    if (vision) about.vision = vision
    if (goals) about.goals = goals
    if (otherSections) about.otherSections = otherSections
    
    await about.save()
    res.json(about)
  } catch (error) {
    next(error)
  }
}

const updateSectionImage = async (req, res, next) => {
  try {
    const { sectionName } = req.params // bio, mission, vision, goals
    if (!req.file) throw new Error('No image file provided')
    
    let about = await About.findOne()
    if (!about) about = await About.create({})
    
    // Check if old image exists and is a GridFS url
    if (about[sectionName] && about[sectionName].image) {
        const oldImage = about[sectionName].image
        if (oldImage.startsWith('/api/images/')) {
            const id = oldImage.split('/').pop()
            await deleteFromGridFS(id)
        }
    }

    const result = await uploadToGridFS(req.file.buffer, req.file.originalname, req.file.mimetype)
    const imageUrl = `/api/images/${result.id}`
    
    if (about[sectionName]) {
      about[sectionName].image = imageUrl
      await about.save()
      res.json(about[sectionName])
    } else {
      await deleteFromGridFS(result.id)
      res.status(400)
      throw new Error('Invalid section name')
    }
  } catch (error) {
    next(error)
  }
}

const updateOtherSectionImage = async (req, res, next) => {
  try {
    const { index } = req.params
    if (!req.file) throw new Error('No image file provided')
    
    let about = await About.findOne()
    if (!about) about = await About.create({})
    
    // Check if old image exists and is a GridFS url
    if (about.otherSections[index] && about.otherSections[index].image) {
        const oldImage = about.otherSections[index].image
        if (oldImage.startsWith('/api/images/')) {
            const id = oldImage.split('/').pop()
            await deleteFromGridFS(id)
        }
    }

    const result = await uploadToGridFS(req.file.buffer, req.file.originalname, req.file.mimetype)
    const imageUrl = `/api/images/${result.id}`
    
    if (about.otherSections[index]) {
      about.otherSections[index].image = imageUrl
      await about.save()
      res.json(about.otherSections[index])
    } else {
      await deleteFromGridFS(result.id)
      res.status(400)
      throw new Error('Invalid section index')
    }
  } catch (error) {
    next(error)
  }
}

module.exports = { getAboutData, updateAboutData, updateSectionImage, updateOtherSectionImage }
