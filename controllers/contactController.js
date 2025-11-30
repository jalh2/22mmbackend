const Contact = require('../models/contactModel')
const { bufferToBase64 } = require('../utils/imageUpload')

const getContactData = async (req, res, next) => {
  try {
    let contact = await Contact.findOne()
    if (!contact) contact = await Contact.create({})
    res.json(contact)
  } catch (error) {
    next(error)
  }
}

const updateContactData = async (req, res, next) => {
  try {
    let contact = await Contact.findOne()
    if (!contact) contact = await Contact.create({})
    
    const { title, description, address, email, phone } = req.body
    
    if (title) contact.title = title
    if (description) contact.description = description
    if (address) contact.address = address
    if (email) contact.email = email
    if (phone) contact.phone = phone
    
    await contact.save()
    res.json(contact)
  } catch (error) {
    next(error)
  }
}

const updateContactImage = async (req, res, next) => {
  try {
    if (!req.file) throw new Error('No image file provided')
    let contact = await Contact.findOne()
    if (!contact) contact = await Contact.create({})
    
    contact.image = bufferToBase64(req.file.buffer, req.file.mimetype)
    await contact.save()
    res.json(contact)
  } catch (error) {
    next(error)
  }
}

module.exports = { getContactData, updateContactData, updateContactImage }
