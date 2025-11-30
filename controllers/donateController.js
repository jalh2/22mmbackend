const Donate = require('../models/donateModel')
const { bufferToBase64 } = require('../utils/imageUpload')

const getDonateData = async (req, res, next) => {
  try {
    let donate = await Donate.findOne()
    if (!donate) donate = await Donate.create({})
    res.json(donate)
  } catch (error) {
    next(error)
  }
}

const updateDonateData = async (req, res, next) => {
  try {
    let donate = await Donate.findOne()
    if (!donate) donate = await Donate.create({})
    
    const { title, description, infoText, paypalLink, stripeLink, otherLinks } = req.body
    
    if (title) donate.title = title
    if (description) donate.description = description
    if (infoText) donate.infoText = infoText
    if (paypalLink) donate.paypalLink = paypalLink
    if (stripeLink) donate.stripeLink = stripeLink
    if (otherLinks) donate.otherLinks = otherLinks
    
    await donate.save()
    res.json(donate)
  } catch (error) {
    next(error)
  }
}

const updateDonateImage = async (req, res, next) => {
  try {
    if (!req.file) throw new Error('No image file provided')
    let donate = await Donate.findOne()
    if (!donate) donate = await Donate.create({})
    
    donate.image = bufferToBase64(req.file.buffer, req.file.mimetype)
    await donate.save()
    res.json(donate)
  } catch (error) {
    next(error)
  }
}

module.exports = { getDonateData, updateDonateData, updateDonateImage }
