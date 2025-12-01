const Contact = require('../models/contactModel')
const { uploadToGridFS, deleteFromGridFS } = require('../utils/gridfs')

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
    
    // Check if old image exists and is a GridFS url
    if (contact.image && contact.image.startsWith('/api/images/')) {
        const id = contact.image.split('/').pop()
        await deleteFromGridFS(id)
    }

    const result = await uploadToGridFS(req.file.buffer, req.file.originalname, req.file.mimetype)
    const imageUrl = `/api/images/${result.id}`
    
    contact.image = imageUrl
    await contact.save()
    res.json(contact)
  } catch (error) {
    next(error)
  }
}

module.exports = { getContactData, updateContactData, updateContactImage }
