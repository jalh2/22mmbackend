const mongoose = require('mongoose')

const workshopHeaderSchema = mongoose.Schema({
  title: { type: String, default: 'Workshops' },
  description: { type: String, default: 'Our Workshops' },
  image: String
}, { timestamps: true })

const workshopInfoSchema = mongoose.Schema({
  title: { type: String, default: 'About Our Workshops' },
  content: { type: String, default: 'Info about workshops...' },
  image: String
}, { timestamps: true })

const workshopPostSchema = mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  images: [String],
  publishedAt: { type: Date, default: Date.now }
}, { timestamps: true })

const WorkshopHeader = mongoose.model('WorkshopHeader', workshopHeaderSchema)
const WorkshopInfo = mongoose.model('WorkshopInfo', workshopInfoSchema)
const WorkshopPost = mongoose.model('WorkshopPost', workshopPostSchema)

module.exports = { WorkshopHeader, WorkshopInfo, WorkshopPost }
