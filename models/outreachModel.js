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
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  images: [String],
  publishedAt: { type: Date, default: Date.now }
}, { timestamps: true })

const outreachSectionPostSchema = mongoose.Schema({
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  images: [String],
  publishedAt: { type: Date, default: Date.now }
}, { timestamps: true })

const outreachSectionSchema = mongoose.Schema({
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  image: String,
  posts: [outreachSectionPostSchema],
  order: { type: Number, default: 0 }
}, { timestamps: true })

const OutreachHeader = mongoose.model('OutreachHeader', outreachHeaderSchema)
const OutreachInfo = mongoose.model('OutreachInfo', outreachInfoSchema)
const OutreachPost = mongoose.model('OutreachPost', outreachPostSchema)
const OutreachSection = mongoose.model('OutreachSection', outreachSectionSchema)

module.exports = { OutreachHeader, OutreachInfo, OutreachPost, OutreachSection }
