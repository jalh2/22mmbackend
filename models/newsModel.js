const mongoose = require('mongoose')

const newsHeaderSchema = mongoose.Schema({
  title: { type: String, default: 'News & Media' },
  description: { type: String, default: 'Latest updates from our ministry.' },
  image: String
}, { timestamps: true })

const newsPostSchema = mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  images: [String],
  publishedAt: { type: Date, default: Date.now }
}, { timestamps: true })

const NewsHeader = mongoose.model('NewsHeader', newsHeaderSchema)
const NewsPost = mongoose.model('NewsPost', newsPostSchema)

module.exports = { NewsHeader, NewsPost }
