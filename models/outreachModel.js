const mongoose = require('mongoose')

const outreachHeaderSchema = mongoose.Schema({
  title: { type: String, default: 'Outreach' },
  description: { type: String, default: 'Our Outreach Programs' },
  image: String
}, { timestamps: true })

const outreachInfoSchema = mongoose.Schema({
  title: { type: String, default: 'About Our Outreach' },
  content: { type: String, default: 'Info about outreach...' },
  image: String
}, { timestamps: true })

const outreachPostSchema = mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  images: [String],
  publishedAt: { type: Date, default: Date.now }
}, { timestamps: true })

const OutreachHeader = mongoose.model('OutreachHeader', outreachHeaderSchema)
const OutreachInfo = mongoose.model('OutreachInfo', outreachInfoSchema)
const OutreachPost = mongoose.model('OutreachPost', outreachPostSchema)

module.exports = { OutreachHeader, OutreachInfo, OutreachPost }
