const mongoose = require('mongoose')

const homeSchema = mongoose.Schema({
  header: {
    title: { type: String, default: 'The 26Minutes Ministry' },
    logo: String
  },
  hero: {
    text: { type: String, default: 'Welcome' },
    images: [String] // Base64 strings, max 4
  },
  snippets: {
    about: {
      title: { type: String, default: 'About Us' },
      content: { type: String, default: 'About content snippet...' },
      image: String
    },
    news: {
      title: { type: String, default: 'Latest News' },
      show: { type: Boolean, default: true }
    },
    workshop: {
      title: { type: String, default: 'Workshops' },
      content: { type: String, default: 'Join our workshops...' },
      image: String
    },
    outreach: {
      title: { type: String, default: 'Outreach' },
      content: { type: String, default: 'Our outreach programs...' },
      image: String
    },
    donate: {
      title: { type: String, default: 'Donate' },
      content: { type: String, default: 'Support us...' },
      image: String
    },
    gallery: {
      title: { type: String, default: 'Gallery' },
      show: { type: Boolean, default: true }
    },
    contact: {
      title: { type: String, default: 'Contact Us' },
      content: { type: String, default: 'Get in touch...' }
    }
  },
  footer: {
    contactInfo: { type: String, default: 'Contact Info...' },
    address: { type: String, default: 'Address...' },
    phone: { type: String, default: 'Phone...' }
  }
}, { timestamps: true })

module.exports = mongoose.model('Home', homeSchema)
