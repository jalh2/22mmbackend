const mongoose = require('mongoose')

const donateSchema = mongoose.Schema({
  title: { type: String, default: 'Donate' },
  description: { type: String, default: 'Support our ministry...' },
  image: String,
  infoText: { type: String, default: 'Information on how to donate...' },
  paypalLink: String,
  stripeLink: String,
  otherLinks: [{
    name: String,
    url: String
  }]
}, { timestamps: true })

module.exports = mongoose.model('Donate', donateSchema)
