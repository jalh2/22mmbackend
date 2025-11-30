const User = require('../models/userModel')

// Login
const loginUser = async (req, res, next) => {
  try {
    const { username, password } = req.body
    const user = await User.findOne({ username })

    if (user && user.matchPassword(password)) {
      req.session.userId = user._id
      req.session.role = user.role
      res.json({
        _id: user._id,
        username: user.username,
        role: user.role,
      })
    } else {
      res.status(401)
      throw new Error('Invalid credentials')
    }
  } catch (error) {
    next(error)
  }
}

// Logout
const logoutUser = (req, res) => {
  req.session.destroy(() => {
    res.json({ message: 'Logged out' })
  })
}

// Get Me
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.session.userId).select('-password')
    if (user) {
      res.json(user)
    } else {
      res.status(404)
      throw new Error('User not found')
    }
  } catch (error) {
    next(error)
  }
}

// Create User (Super Admin Only)
const createUser = async (req, res, next) => {
  try {
    const { username, password, role } = req.body
    
    const userExists = await User.findOne({ username })
    if (userExists) {
      res.status(400)
      throw new Error('User already exists')
    }

    const user = await User.create({ username, password, role: role || 'admin' })
    
    if (user) {
      res.status(201).json({
        _id: user._id,
        username: user.username,
        role: user.role
      })
    } else {
      res.status(400)
      throw new Error('Invalid user data')
    }
  } catch (error) {
    next(error)
  }
}

const getUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).select('-password')
    res.json(users)
  } catch (error) {
    next(error)
  }
}

const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
    if (user) {
      await user.deleteOne()
      res.json({ message: 'User removed' })
    } else {
      res.status(404)
      throw new Error('User not found')
    }
  } catch (error) {
    next(error)
  }
}

module.exports = { loginUser, logoutUser, getMe, createUser, getUsers, deleteUser }
