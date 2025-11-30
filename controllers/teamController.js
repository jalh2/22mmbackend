const { TeamHeader, TeamMember } = require('../models/teamModel')
const { bufferToBase64 } = require('../utils/imageUpload')

// Header
const getHeader = async (req, res, next) => {
  try {
    let header = await TeamHeader.findOne()
    if (!header) header = await TeamHeader.create({})
    res.json(header)
  } catch (error) {
    next(error)
  }
}

const updateHeader = async (req, res, next) => {
  try {
    let header = await TeamHeader.findOne()
    if (!header) header = await TeamHeader.create({})
    const { title, description } = req.body
    if (title) header.title = title
    if (description) header.description = description
    await header.save()
    res.json(header)
  } catch (error) {
    next(error)
  }
}

const updateHeaderImage = async (req, res, next) => {
  try {
    if (!req.file) throw new Error('No image file provided')
    let header = await TeamHeader.findOne()
    if (!header) header = await TeamHeader.create({})
    header.image = bufferToBase64(req.file.buffer, req.file.mimetype)
    await header.save()
    res.json(header)
  } catch (error) {
    next(error)
  }
}

// Members
const getMembers = async (req, res, next) => {
  try {
    const members = await TeamMember.find().sort({ createdAt: 1 })
    res.json(members)
  } catch (error) {
    next(error)
  }
}

const getMemberById = async (req, res, next) => {
  try {
    const member = await TeamMember.findById(req.params.id)
    if (member) res.json(member)
    else {
      res.status(404)
      throw new Error('Member not found')
    }
  } catch (error) {
    next(error)
  }
}

const createMember = async (req, res, next) => {
  try {
    const { name, role, description } = req.body
    const member = await TeamMember.create({ name, role, description })
    res.status(201).json(member)
  } catch (error) {
    next(error)
  }
}

const updateMember = async (req, res, next) => {
  try {
    const { name, role, description } = req.body
    const member = await TeamMember.findById(req.params.id)
    if (member) {
      if (name) member.name = name
      if (role) member.role = role
      if (description) member.description = description
      await member.save()
      res.json(member)
    } else {
      res.status(404)
      throw new Error('Member not found')
    }
  } catch (error) {
    next(error)
  }
}

const deleteMember = async (req, res, next) => {
  try {
    const member = await TeamMember.findById(req.params.id)
    if (member) {
      await member.deleteOne()
      res.json({ message: 'Member removed' })
    } else {
      res.status(404)
      throw new Error('Member not found')
    }
  } catch (error) {
    next(error)
  }
}

const updateMemberImage = async (req, res, next) => {
  try {
    if (!req.file) throw new Error('No image file provided')
    const member = await TeamMember.findById(req.params.id)
    if (member) {
      member.image = bufferToBase64(req.file.buffer, req.file.mimetype)
      await member.save()
      res.json(member)
    } else {
      res.status(404)
      throw new Error('Member not found')
    }
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getHeader, updateHeader, updateHeaderImage,
  getMembers, getMemberById, createMember, updateMember, deleteMember,
  updateMemberImage
}
