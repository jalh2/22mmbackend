const About = require('../models/aboutModel')
const { bufferToBase64 } = require('../utils/imageUpload')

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
    
    const base64Image = bufferToBase64(req.file.buffer, req.file.mimetype)
    
    if (about[sectionName]) {
      about[sectionName].image = base64Image
      await about.save()
      res.json(about[sectionName])
    } else {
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
    
    const base64Image = bufferToBase64(req.file.buffer, req.file.mimetype)
    
    if (about.otherSections[index]) {
      about.otherSections[index].image = base64Image
      await about.save()
      res.json(about.otherSections[index])
    } else {
      res.status(400)
      throw new Error('Invalid section index')
    }
  } catch (error) {
    next(error)
  }
}

module.exports = { getAboutData, updateAboutData, updateSectionImage, updateOtherSectionImage }
