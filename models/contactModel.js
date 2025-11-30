const mongoose = require('mongoose')

const contactSchema = mongoose.Schema({
  title: { type: String, default: 'Contact Us' },
  description: { type: String, default: 'Get in touch with us.' },
  image: String,
  address: { type: String, default: 'Address...' },
  email: { type: String, default: 'Email...' },
  phone: { type: String, default: 'Phone...' }
}, { timestamps: true })

module.exports = mongoose.model('Contact', contactSchema)
