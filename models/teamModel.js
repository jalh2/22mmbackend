const mongoose = require('mongoose')

const teamHeaderSchema = mongoose.Schema({
  title: { type: String, default: 'Meet Our Team' },
  description: { type: String, default: 'The people behind the ministry.' },
  image: String
}, { timestamps: true })

const teamMemberSchema = mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  description: { type: String, default: '' },
  image: String
}, { timestamps: true })

const TeamHeader = mongoose.model('TeamHeader', teamHeaderSchema)
const TeamMember = mongoose.model('TeamMember', teamMemberSchema)

module.exports = { TeamHeader, TeamMember }
