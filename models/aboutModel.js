const mongoose = require('mongoose')

const aboutSchema = mongoose.Schema({
  bio: {
    title: { type: String, default: 'Organization Bio' },
    content: { type: String, default: 'Bio content...' },
    image: String
  },
  mission: {
    title: { type: String, default: 'Our Mission' },
    content: { type: String, default: 'Mission content...' },
    image: String
  },
  vision: {
    title: { type: String, default: 'Our Vision' },
    content: { type: String, default: 'Vision content...' },
    image: String
  },
  goals: {
    title: { type: String, default: 'Our Goals' },
    content: { type: String, default: 'Goals content...' },
    image: String
  },
  otherSections: [{
    title: String,
    content: String,
    image: String
  }]
}, { timestamps: true })

module.exports = mongoose.model('About', aboutSchema)
